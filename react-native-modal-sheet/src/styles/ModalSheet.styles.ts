import { StyleSheet } from 'react-native';

// Spelled out instead of spreading StyleSheet.absoluteFillObject: newer React
// Native versions no longer export it (spreading `undefined` silently drops the
// positioning), and on older versions StyleSheet.absoluteFill is a registered
// style id rather than an object, so it can't be spread either.
const absoluteFill = {
  position: 'absolute',
  top: 0,
  right: 0,
  bottom: 0,
  left: 0,
} as const;

export const modalSheetStyles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  backdrop: {
    ...absoluteFill,
  },
  backdropAnimated: {
    ...absoluteFill,
    backgroundColor: 'black',
  },
  sheet: {
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 20,
    width: '100%',
  },
  handleContainer: {
    alignItems: 'center',
    paddingVertical: 16,
    paddingBottom: 20,
    width: '100%',
    backgroundColor: 'transparent',
    minHeight: 44,
  },
  handle: {
    width: 40,
    height: 5,
    borderRadius: 2.5,
  },
  content: {
    flexShrink: 1,
  },
});
