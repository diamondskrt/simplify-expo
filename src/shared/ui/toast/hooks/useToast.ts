import { createToastHook } from '@gluestack-ui/core/toast/creator';
import { AnimatePresence } from '@legendapp/motion';

import { MotionView } from '../ui';

const useToast = createToastHook(MotionView, AnimatePresence);

export { useToast };
