import { TouchableOpacity, Text, ActivityIndicator, type TouchableOpacityProps } from 'react-native';

type Variant = 'primary' | 'outline' | 'ghost';
type Size = 'sm' | 'md' | 'lg';

interface ButtonProps extends TouchableOpacityProps {
  label: string;
  variant?: Variant;
  size?: Size;
  loading?: boolean;
}

const variantStyles: Record<Variant, { container: string; text: string }> = {
  primary: {
    container: 'bg-primary-600 border border-primary-600',
    text: 'text-white font-semibold',
  },
  outline: {
    container: 'bg-transparent border border-primary-600',
    text: 'text-primary-600 font-semibold',
  },
  ghost: {
    container: 'bg-transparent border border-transparent',
    text: 'text-primary-600 font-medium',
  },
};

const sizeStyles: Record<Size, { container: string; text: string }> = {
  sm: { container: 'px-3 py-1.5 rounded-lg', text: 'text-sm' },
  md: { container: 'px-5 py-3 rounded-xl', text: 'text-base' },
  lg: { container: 'px-6 py-4 rounded-xl', text: 'text-lg' },
};

export function Button({
  label,
  variant = 'primary',
  size = 'md',
  loading = false,
  disabled,
  ...props
}: ButtonProps) {
  const isDisabled = disabled || loading;

  return (
    <TouchableOpacity
      activeOpacity={0.75}
      disabled={isDisabled}
      className={`
        flex-row items-center justify-center
        ${variantStyles[variant].container}
        ${sizeStyles[size].container}
        ${isDisabled ? 'opacity-50' : ''}
      `}
      {...props}
    >
      {loading && (
        <ActivityIndicator
          size="small"
          color={variant === 'primary' ? '#fff' : '#2563eb'}
          className="mr-2"
        />
      )}
      <Text className={`${variantStyles[variant].text} ${sizeStyles[size].text}`}>{label}</Text>
    </TouchableOpacity>
  );
}
