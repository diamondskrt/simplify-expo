import { LogOutIcon, XIcon } from 'lucide-react-native';

import { useSignout } from '~/shared/api';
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
  Icon,
} from '~/shared/ui';

export function HeaderDrawer({
  showDrawer,
  setShowDrawer,
}: {
  showDrawer: boolean;
  setShowDrawer: (show: boolean) => void;
}) {
  const { mutateAsync: signout } = useSignout();

  const handleSignout = async () => {
    try {
      await signout();
    } catch (error) {
      console.error('Error signing out:', error);
    }
  };

  return (
    <Drawer
      isOpen={showDrawer}
      size="full"
      anchor="right"
      onClose={() => {
        setShowDrawer(false);
      }}
    >
      <DrawerBackdrop />
      <DrawerContent>
        <DrawerHeader>
          <Heading size="lg">Settings</Heading>
          <DrawerCloseButton>
            <Icon as={XIcon} />
          </DrawerCloseButton>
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
