import React from 'react';
import { Text , TextProps } from 'react-native';
import { TYPOGRAPHY } from '../theme/typography';

interface AppTextProps  extends TextProps {
  variant?: keyof typeof TYPOGRAPHY;
}

export const AppText = ({variant = 'labelSmall',style, ...props}: AppTextProps) => {

    return (
        <Text {...props} style={[TYPOGRAPHY[variant], style]}  />);
}