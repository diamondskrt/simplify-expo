import { cn } from '@gluestack-ui/utils/nativewind-utils';
import { Link } from 'expo-router';
import { useState } from 'react';

import {
  Badge,
  Button,
  ButtonText,
  Card,
  HStack,
  Image,
  Modal,
  Text,
  View,
  VStack,
} from '~/shared/ui';

import { useSubscriptionCard } from '../hooks';
import type { SubscriptionCardProps } from '../model';

export function SubscriptionCard({
  subscription,
  className,
  ...props
}: SubscriptionCardProps) {
  const { id, imgUrl, title, description, price, status } = subscription;

  const [isConfirmModalOpen, setIsConfirmModalOpen] = useState(false);

  const { onDeleteSubscription } = useSubscriptionCard();

  return (
    <Card {...props} className={cn(className, 'p-0')}>
      <View className="h-[200px] bg-gradient-to-r from-muted-foreground to-black">
        {imgUrl && <Image source={imgUrl} size="full" alt={title} />}
      </View>
      <View className="p-4">
        <VStack space="md">
          <HStack className="justify-between">
            <Text>{price} $</Text>
            <Badge label={status} action="primary" />
          </HStack>
          <Text>{title}</Text>
          <Text className="line-clamp-3">{description}</Text>
          <HStack space="md">
            <Link href={`/subscription/${id}/edit`} asChild>
              <Button size="sm">
                <ButtonText>edit</ButtonText>
              </Button>
            </Link>
            <Button
              variant="ghost"
              action="error"
              size="sm"
              onPress={() => setIsConfirmModalOpen(true)}
            >
              <ButtonText>delete</ButtonText>
            </Button>
            <Modal
              isOpen={isConfirmModalOpen}
              setIsOpen={setIsConfirmModalOpen}
              showCloseBtn={false}
              title="Are you sure you want to delete this subscription?"
              description="Deleting the subscription will remove it permanently and cannot be undone. Please confirm if you want to proceed."
              okText="Delete"
              onOk={() => {
                onDeleteSubscription(subscription);
              }}
            />
          </HStack>
        </VStack>
      </View>
    </Card>
  );
}
