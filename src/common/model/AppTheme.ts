export const APP_THEME = {
    DEFAULT: 'default',
    LIGHT: 'light',
} as const;

export const APP_THEME_OPTIONS = [
    {id: APP_THEME.DEFAULT, nameKey: 'set.theme.dark', bg: '#1f1e1b', lines: ['#edede8', '#a9a6a0', '#d97757']},
    {id: APP_THEME.LIGHT, nameKey: 'set.theme.light', bg: '#ffffff', lines: ['#141413', '#797671', '#c15f3c']},
];
