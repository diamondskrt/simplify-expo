import { XIcon } from 'lucide-react-native';
import React from 'react';

import { Button, ButtonText } from '../../button';
import { Heading } from '../../heading';
import { Icon } from '../../icon';
import { Text } from '../../text';
import type { IModalProps } from '../model';

import type { UIModal } from './modal-items';
import {
  ModalBackdrop,
  ModalBody,
  ModalCloseButton,
  ModalComp,
  ModalContent,
  ModalFooter,
  ModalHeader,
} from './modal-items';

const Modal = React.forwardRef<React.ComponentRef<typeof UIModal>, IModalProps>(
  function Modal(
    {
      isOpen,
      setIsOpen,
      showCloseBtn = true,
      title,
      description,
      cancelText = 'Cancel',
      okText = 'Ok',
      onOk,
      ...modalProps
    },
    ref
  ) {
    return (
      <ModalComp
        isOpen={isOpen}
        onClose={() => {
          setIsOpen?.(false);
        }}
        size="md"
        {...modalProps}
        ref={ref}
      >
        <ModalBackdrop />
        <ModalContent>
          <ModalHeader>
            {title && <Heading size="lg">{title}</Heading>}
            {showCloseBtn && (
              <ModalCloseButton>
                <Icon as={XIcon} />
              </ModalCloseButton>
            )}
          </ModalHeader>
          {description && (
            <ModalBody>
              <Text>{description}</Text>
            </ModalBody>
          )}
          <ModalFooter>
            <Button
              variant="outline"
              className="mr-3"
              onPress={() => {
                setIsOpen?.(false);
              }}
            >
              <ButtonText>{cancelText}</ButtonText>
            </Button>
            <Button
              onPress={() => {
                onOk?.();
                setIsOpen?.(false);
              }}
            >
              <ButtonText>{okText}</ButtonText>
            </Button>
          </ModalFooter>
        </ModalContent>
      </ModalComp>
    );
  }
);

Modal.displayName = 'Modal';

export { Modal };
