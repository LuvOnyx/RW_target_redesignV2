import type { TargetAndTransition, VariantLabels } from 'framer-motion';

export type AnimationType =
    | 'fade'
    | 'scale'
    | 'slideUp'
    | 'slideDown'
    | 'rotate'
    | 'bounce'
    | 'slideLeft'
    | 'slideRight'
    | 'popIn';

export const animations: Record<AnimationType, {
    initial: TargetAndTransition | VariantLabels;
    animate: TargetAndTransition | VariantLabels;
    exit: TargetAndTransition | VariantLabels;
}> = {
    fade: {
        initial: { opacity: 0 },
        animate: { opacity: 1 },
        exit: { opacity: 0 },
    },
    scale: {
        initial: { scale: 0, opacity: 0 },
        animate: { scale: 1, opacity: 1 },
        exit: { scale: 0, opacity: 0 },
    },
    slideUp: {
        initial: { y: 50, opacity: 0 },
        animate: { y: 0, opacity: 1 },
        exit: { y: -50, opacity: 0 },
    },
    slideDown: {
        initial: { y: -50, opacity: 0 },
        animate: { y: 0, opacity: 1 },
        exit: { y: 50, opacity: 0 },
    },
    rotate: {
        initial: { rotate: 30, opacity: 0 },
        animate: { rotate: 0, opacity: 1 },
        exit: { rotate: 30, opacity: 0 },
    },
    bounce: {
        initial: { y: -20, opacity: 0 },
        animate: { y: 0, opacity: 1 },
        exit: { y: -20, opacity: 0 },
    },
    slideLeft: {
        initial: { x: 50, opacity: 0 },
        animate: { x: 0, opacity: 1 },
        exit: { x: -50, opacity: 0 },
    },
    slideRight: {
        initial: { x: -50, opacity: 0 },
        animate: { x: 0, opacity: 1 },
        exit: { x: 50, opacity: 0 },
    },
    popIn: {
        initial: { scale: 0.5, opacity: 0 },
        animate: { scale: 1, opacity: 1 },
        exit: { scale: 0.5, opacity: 0 },
    },
};
