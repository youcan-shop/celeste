import type { WritableComputedRef } from 'vue';
import tinycolor from 'tinycolor2';
import { computed } from 'vue';

type TinyColorFormat = 'hex8' | 'hex' | 'rgb' | 'hsv' | 'hsl';

export interface useTinyColorModelProps {
  modelValue?: tinycolor.ColorInput;
}

export const ColorPickerEmits = ['update:modelValue'];

export function defineColorModel(props: useTinyColorModelProps, emit: any): WritableComputedRef<tinycolor.Instance, tinycolor.ColorInput> {
  let originalFormat: TinyColorFormat;

  const tinyColorRef = computed({
    get: () => {
      const colorInput = props.modelValue;
      const value = tinycolor(colorInput);

      originalFormat = value.getFormat() as TinyColorFormat;

      return value;
    },
    set: (newValue: tinycolor.ColorInput) => {
      const newTinyColor = tinycolor(newValue);

      if (tinycolor.equals(newTinyColor, props.modelValue)) {
        return;
      }

      const transformedValue = transformToOriginalInputFormat(
        newTinyColor,
        originalFormat,
      );

      emit('update:modelValue', transformedValue);
    },
  });

  return tinyColorRef;
}

export function transformToOriginalInputFormat(color: tinycolor.Instance, originalFormat: string): string {
  const format = (originalFormat || 'hex') as TinyColorFormat;

  return color.toString(format === 'hex' && color.getAlpha() < 1 ? 'hex8' : format);
}
