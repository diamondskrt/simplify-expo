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
      showModal,
      setShowModal,
      title,
      description,
      cancelText = 'Cancel',
      okText = 'Ok',
      ...modalProps
    },
    ref
  ) {
    return (
      <ModalComp
        isOpen={showModal}
        onClose={() => {
          setShowModal?.(false);
        }}
        size="md"
        {...modalProps}
        ref={ref}
      >
        <ModalBackdrop />
        <ModalContent>
          <ModalHeader>
            {title && <Heading size="lg">{title}</Heading>}
            <ModalCloseButton>
              <Icon as={XIcon} />
            </ModalCloseButton>
          </ModalHeader>
          {description && (
            <ModalBody>
              <Text>{description}</Text>
            </ModalBody>
          )}
          <ModalFooter>
            <Button
              variant="outline"
              action="secondary"
              className="mr-3"
              onPress={() => {
                setShowModal?.(false);
              }}
            >
              <ButtonText>{cancelText}</ButtonText>
            </Button>
            <Button
              onPress={() => {
                setShowModal?.(false);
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
