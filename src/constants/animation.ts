// Animation constants to avoid magic numbers
export const ANIMATION_DELAYS = {
  FEATURE_CARD_BASE: 0.1,
  THEME_TOGGLE: 0.5,
  FORM_TRANSITION: 0.6,
  SUCCESS_MESSAGE: 0.2,
} as const;

export const ANIMATION_DURATIONS = {
  DEFAULT: 0.6,
  QUICK: 0.3,
  THEME_TOGGLE: 0.5,
  FORM_SUCCESS: 0.5,
} as const;

export const TIMEOUTS = {
  FORM_SUBMIT_SIMULATION: 2000,
  SUCCESS_MESSAGE_DISPLAY: 3000,
} as const;

export const SPRING_CONFIG = {
  type: "spring" as const,
  stiffness: 500,
};
