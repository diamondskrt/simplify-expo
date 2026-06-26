import { cn } from '@gluestack-ui/utils/nativewind-utils';
import { Link } from 'expo-router';

import {
  Button,
  ButtonText,
  Card,
  HStack,
  Image,
  Text,
  View,
  VStack,
} from '~/shared/ui';

import type { SubscriptionCardProps } from '../model';

export function SubscriptionCard({
  subscription,
  className,
  ...props
}: SubscriptionCardProps) {
  const { id, imgUrl, title, description, price } = subscription;

  return (
    <Card {...props} className={cn(className, 'p-0')}>
      <View className="h-[200px] bg-gradient-to-r from-muted-foreground to-black">
        {imgUrl && <Image source={imgUrl} size="full" alt={title} />}
      </View>
      <View className="p-4">
        <VStack space="md">
          <Text>{price} $</Text>
          <Text>{title}</Text>
          <Text className="line-clamp-3">{description}</Text>
          <HStack space="md">
            <Link href={`/subscription/${id}/edit`}>
              <Button size="sm">
                <ButtonText>edit</ButtonText>
              </Button>
            </Link>
            <Button variant="ghost" action="error" size="sm">
              <ButtonText>delete</ButtonText>
            </Button>
          </HStack>
        </VStack>
      </View>
    </Card>
  );
}
