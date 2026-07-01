import { ChevronLeftIcon, LogOutIcon } from 'lucide-react-native';

import { useSignout } from '~/shared/api';
import { useHandleError } from '~/shared/hooks';
import {
  Button,
  ButtonIcon,
  ButtonText,
  Drawer,
  DrawerBackdrop,
  DrawerBody,
  DrawerCloseButton,
  DrawerContent,
  DrawerHeader,
  Heading,
  HStack,
  Icon,
} from '~/shared/ui';

export function HeaderDrawer({
  isOpen,
  setIsOpen,
}: {
  isOpen: boolean;
  setIsOpen: (show: boolean) => void;
}) {
  const { showErrorToast } = useHandleError();
  const { mutateAsync: signout } = useSignout();

  const handleSignout = async () => {
    try {
      await signout();
    } catch (error) {
      showErrorToast({
        toastId: 'logout-error',
        errorMessage: `Error logout: ${(error as Error).message}`,
      });
    }
  };

  return (
    <Drawer
      isOpen={isOpen}
      size="full"
      anchor="right"
      onClose={() => {
        setIsOpen(false);
      }}
    >
      <DrawerBackdrop />
      <DrawerContent>
        <DrawerHeader>
          <HStack space="md" className="items-center justify-between">
            <DrawerCloseButton>
              <Icon as={ChevronLeftIcon} size="xl" />
            </DrawerCloseButton>
            <Heading size="md">Settings</Heading>
          </HStack>
        </DrawerHeader>
        <DrawerBody className="items-center justify-center">
          <Button variant="ghost" onPress={handleSignout}>
            <ButtonIcon as={LogOutIcon} />
            <ButtonText>Logout</ButtonText>
          </Button>
        </DrawerBody>
      </DrawerContent>
    </Drawer>
  );
}
