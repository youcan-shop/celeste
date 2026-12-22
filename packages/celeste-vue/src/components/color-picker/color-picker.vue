<script setup lang="ts">
import type { HTMLAttributes } from 'vue';
import type { ColorKey } from '@/utils/color';
import { useForwardPropsEmits } from 'reka-ui';
import tinycolor from 'tinycolor2';
import { computed, ref, watch } from 'vue';
import { useDelegatedProps } from '@/composables/use-delegated-props';
import { clamp, COLOR_NUMBER_VALIDATION_PATTERN, getColorConstraints, HEX_VALIDATION_PATTERN, truncColorValue } from '@/utils/color';
import { Button } from '../button';
import { Popover, PopoverContent, PopoverTrigger } from '../popover';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../select';
import { ColorArea, HueSlider } from './';
import AlphaSlider from './alpha-slider.vue';
import ColorField from './color-field.vue';
import ColorSwatch from './color-swatch.vue';
import { defineColorModel, transformToOriginalInputFormat } from './composable/use-color-model';

export type ColorFormat = 'hex' | 'rgb' | 'hsl' | 'hsb';

export interface ColorPickerProps {
  modelValue?: string | tinycolor.ColorInput;
  label?: string;
  class?: HTMLAttributes['class'];
  formats?: ColorFormat[];
  defaultFormat?: ColorFormat;
  colorSwatchLabel?: string;
}

export interface ColorPickerEmits {
  'update:modelValue': [value: string];
}

interface ColorSelectionOptions {
  signal?: AbortSignal;
}

interface ColorSelectionResult {
  sRGBHex: string;
}

interface EyeDropper {
  open: (options?: ColorSelectionOptions) => Promise<ColorSelectionResult>;
}

interface EyeDropperConstructor {
  new (): EyeDropper;
}

declare global {
  interface Window {
    EyeDropper?: EyeDropperConstructor | undefined;
  }
}

const props = withDefaults(defineProps<ColorPickerProps>(), {
  modelValue: 'hsl(240, 100%, 50%)',
  formats: () => ['hex', 'rgb', 'hsl', 'hsb'],
  label: 'Pick Color',
  colorSwatchLabel: 'Recommended Colors',
});

const emit = defineEmits<ColorPickerEmits>();

const FORMAT_KEYS: Record<ColorFormat, ColorKey[]> = {
  hex: ['a'],
  rgb: ['r', 'g', 'b', 'a'],
  hsl: ['h', 's', 'l', 'a'],
  hsb: ['h', 's', 'v', 'a'],
};

const COLOR_FIELDS: Record<ColorKey, { name: string; unit: string }> = {
  r: { name: 'red', unit: '' },
  g: { name: 'green', unit: '' },
  b: { name: 'blue', unit: '' },
  h: { name: 'hue', unit: '°' },
  s: { name: 'saturation', unit: '%' },
  l: { name: 'lightness', unit: '%' },
  v: { name: 'brightness', unit: '%' },
  a: { name: 'alpha', unit: '%' },
};

const delegatedProps = useDelegatedProps(props, 'class');
const forwarded = useForwardPropsEmits(delegatedProps, emit);

const tinyColorRef = defineColorModel(props, emit);

const hueRef = ref(tinyColorRef.value.toHsl().h);
const currentColorFormat = ref(props.defaultFormat || 'hex');
const eyeDropper = ref<EyeDropper | null>(null);

const hex = computed(() => tinyColorRef.value.toHexString().toUpperCase());

watch(tinyColorRef, (tinyColorInstance) => {
  const newHue = tinyColorInstance.toHsl().h;
  const saturation = tinyColorInstance.toHsl().s;

  // Preserve hue when color becomes grayscale (saturation is 0)
  if (saturation === 0 && hueRef.value !== 0) {
    return;
  }

  hueRef.value = newHue;
}, { immediate: true });

if (window.EyeDropper) {
  eyeDropper.value = new window.EyeDropper();
}

function sipColor() {
  if (!eyeDropper.value) {
    return;
  }

  eyeDropper.value.open().then((result: any) => {
    const newColor = tinycolor(result.sRGBHex);
    tinyColorRef.value = newColor;
  }).catch((_: Error) => {
    // Do nothing, this prevents an error from being thrown if the user cancels the color selection.
  });
}

function getCurrentColorValue(key: ColorKey) {
  let currentValue = 0;

  if (key === 'r' || key === 'g' || key === 'b') {
    currentValue = tinyColorRef.value.toRgb()[key];
  }
  else if (key === 'h') {
    currentValue = tinyColorRef.value.toHsl().h;
  }
  else if (key === 's' || key === 'l' || key === 'v') {
    if (currentColorFormat.value === 'hsl') {
      const currentHsl = tinyColorRef.value.toHsl();
      currentValue = key === 's' ? currentHsl.s * 100 : currentHsl.l * 100;
    }
    else {
      const currentHsv = tinyColorRef.value.toHsv();
      currentValue = key === 's' ? currentHsv.s * 100 : currentHsv.v * 100;
    }
  }
  else if (key === 'a') {
    currentValue = tinyColorRef.value.getAlpha() * 100;
  }

  return currentValue;
}

function nextInputValue(event: Event) {
  const input = event.target as HTMLInputElement;
  const { length } = input.value;

  return input.value.slice(0, input.selectionStart ?? length) + ((event as InputEvent).data ?? '') + input.value.slice(input.selectionEnd ?? length);
}

function validateInput(event: Event) {
  if (!COLOR_NUMBER_VALIDATION_PATTERN.test(nextInputValue(event).replace(/[%°]/g, '').trim())) {
    event.preventDefault();
  }
}

function validateHexInput(event: Event) {
  if (!HEX_VALIDATION_PATTERN.test(nextInputValue(event))) {
    event.preventDefault();
  }
}

function inputChangeHex(text: string) {
  const color = tinycolor(text);

  if (color.isValid()) {
    tinyColorRef.value = color.setAlpha(tinyColorRef.value.getAlpha());
  }
}

function inputChangeColor(text: string, key: ColorKey) {
  const value = truncColorValue(text);

  if (Number.isNaN(value)) {
    return;
  }

  const { min, max } = getColorConstraints(key);
  tinyColorRef.value = withColorValue(key, clamp(value, min, max));
}

function withColorValue(key: ColorKey, value: number) {
  if (key === 'a') {
    return tinyColorRef.value.clone().setAlpha(value / 100);
  }

  if (key === 'r' || key === 'g' || key === 'b') {
    return tinycolor({ ...tinyColorRef.value.toRgb(), [key]: value });
  }

  return tinycolor({
    ...(currentColorFormat.value === 'hsl' ? tinyColorRef.value.toHsl() : tinyColorRef.value.toHsv()),
    [key]: key === 'h' ? value : value / 100,
  });
}

function handleColorValueKeyDown(event: KeyboardEvent, key: ColorKey) {
  const step = event.key === 'ArrowUp' ? 1 : -1;
  const { min, max } = getColorConstraints(key);

  for (let value = Math.round(getCurrentColorValue(key)) + step; value >= min && value <= max; value += step) {
    const color = transformToOriginalInputFormat(withColorValue(key, value), tinyColorRef.value.getFormat());

    if (!tinycolor.equals(color, tinyColorRef.value)) {
      tinyColorRef.value = color;
      return;
    }
  }
}
</script>

<template>
  <Popover>
    <PopoverTrigger>
      <slot name="trigger">
        <Button
          class="celeste-picker-trigger"
          intent="neutral"
          variant="stroke"
        >
          <span class="celeste-selected-color" />
          {{ label }}
        </Button>
      </slot>
    </PopoverTrigger>
    <PopoverContent :dismissible="false">
      <div class="celeste-color-picker-wrapper" v-bind="forwarded">
        <div class="celeste-color-picker">
          <ColorArea
            v-model="tinyColorRef"
            :hue="hueRef"
          />
          <HueSlider v-model="hueRef" />
          <AlphaSlider v-model="tinyColorRef" />
          <div class="celeste-color-control-panel">
            <Select v-model="currentColorFormat" name="color-format">
              <SelectTrigger variant="inline">
                <SelectValue placeholder="HEX" class="celeste-selected-color-format">
                  {{ currentColorFormat }}
                </SelectValue>
              </SelectTrigger>
              <SelectContent width="fit">
                <SelectItem
                  v-for="format in props.formats"
                  :key="format"
                  :value="format"
                >
                  <span class="celeste-color-format">
                    {{ format }}
                  </span>
                </SelectItem>
              </SelectContent>
            </Select>
            <div
              class="celeste-color-controls"
            >
              <Button
                v-if="eyeDropper"
                class="celeste-color-sip"
                variant="stroke"
                size="xxs"
                intent="neutral"
                @click="sipColor"
              >
                <i class="i-celeste-sip-line" />
              </Button>
              <div class="celeste-color-format-inputs">
                <ColorField
                  v-if="currentColorFormat === 'hex'"
                  :value="hex"
                  name="hex"
                  placeholder="#FFFFFF"
                  class="color-input"
                  @beforeinput="validateHexInput"
                  @commit="inputChangeHex"
                />
                <ColorField
                  v-for="key in FORMAT_KEYS[currentColorFormat]"
                  :key="key"
                  :value="`${getCurrentColorValue(key).toFixed()}${COLOR_FIELDS[key].unit}`"
                  :name="COLOR_FIELDS[key].name"
                  class="color-input"
                  @beforeinput="validateInput"
                  @commit="text => inputChangeColor(text, key)"
                  @keydown.up.prevent.stop="(e: KeyboardEvent) => handleColorValueKeyDown(e, key)"
                  @keydown.down.prevent.stop="(e: KeyboardEvent) => handleColorValueKeyDown(e, key)"
                />
              </div>
            </div>
          </div>
        </div>
        <div class="celeste-color-swatches">
          <slot v-if="$slots.swatches" name="swatches" />
          <ColorSwatch
            v-else
            v-model="tinyColorRef"
            :label="colorSwatchLabel"
            :hue="hueRef"
          />
        </div>
      </div>
    </PopoverContent>
  </Popover>
</template>

<style scoped lang="scss">
.celeste-picker-trigger {
  gap: var(--spacing-12);

  .celeste-selected-color {
    --color-tile-size: 20px;

    display: block;
    width: var(--color-tile-size);
    height: var(--color-tile-size);
    border: 1px solid var(--color-bg-soft-200);
    border-radius: var(--radius-4);
    background-color: v-bind(modelValue);
  }
}

.celeste-color-picker-wrapper {
  display: grid;
  box-sizing: border-box;
  width: 272px;

  .celeste-color-picker {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: var(--spacing-16);
    gap: var(--spacing-12);

    & > * {
      box-sizing: border-box;
    }

    .celeste-color-control-panel {
      display: flex;
      flex-direction: column;
      width: 100%;
      gap: var(--spacing-4);

      .celeste-selected-color-format {
        text-transform: uppercase;
      }

      .celeste-color-controls {
        display: flex;
        width: 100%;
        height: 32px;

        .celeste-color-sip {
          border-start-end-radius: 0;
          border-end-end-radius: 0;

          &:focus-within {
            z-index: 2;
          }
        }

        & > * {
          box-sizing: border-box;
          height: 100%;
        }

        .celeste-color-format-inputs {
          display: flex;

          .color-input {
            margin-inline-start: -1px;
            border-radius: 0;

            &:focus-within {
              z-index: 2;
            }

            &:last-child {
              border-start-end-radius: var(--radius-8);
              border-end-end-radius: var(--radius-8);
            }

            &:first-child:nth-last-child(4),
            &:first-child:nth-last-child(4) ~ * {
              flex: 1;
            }

            &:first-child:nth-last-child(2) {
              flex: 3;
            }

            &:last-child:nth-child(2) {
              flex: 1;
            }
          }

          &:first-child:last-child {
            .color-input:first-child {
              border-start-start-radius: var(--radius-8);
              border-end-start-radius: var(--radius-8);
            }
          }
        }
      }
    }
  }

  .celeste-color-swatches {
    display: flex;
    flex-direction: column;
    padding: var(--radius-16);
    border-block-start: 1px solid var(--color-stroke-soft-200);
  }
}

:deep(.celeste-color-format) {
  text-transform: uppercase;
}

:deep(.celeste-color-thumb) {
  position: absolute;
  width: 12px;
  height: 12px;
  transform: translate(-50%, -50%);
  border-radius: 50%;
  box-shadow:
    0 0 0 2px var(--color-bg-white-0),
    var(--shadow-toggle-switch);
}

:deep(.celeste-color-slider) {
  --track-height: 8px;

  width: 100%;
  padding-block: var(--spacing-4);

  .slider-track {
    position: relative;
    width: 100%;
    height: var(--track-height);
    border-radius: calc(var(--track-height) / 2);

    .celeste-color-thumb {
      top: calc(var(--track-height) / 2);
    }
  }
}
</style>
