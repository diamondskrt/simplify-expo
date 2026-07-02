import {
  Alert,
  AlertText,
  Heading,
  ScrollView,
  Text,
  VStack,
} from '~/shared/ui';
import { SubscriptionCarousel } from '~/widgets/subscription-carousel';

export function HomePage() {
  return (
    <ScrollView>
      <VStack space="xl" className="px-4 py-4">
        <VStack space="md" className="rounded-lg p-4">
          <Heading size="2xl" className="text-center">
            Take Control of Your Subscriptions with Simplify
          </Heading>
          <Text className="text-center">
            Netflix, Spotify, ChatGPT, YouTube Premium, cloud services, and
            dozens of other subscriptions — no more remembering payment dates
            manually. Simplify keeps all your subscriptions in one place, shows
            how much you spend each month, reminds you before upcoming renewals,
            and helps you eliminate unnecessary expenses.
          </Text>
          <Alert action="primary">
            <AlertText>
              The built-in subscription manager only works with the subscription
              to which the message with the manager link was sent.
            </AlertText>
          </Alert>
        </VStack>

        <VStack space="md">
          <Heading>Your Subscriptions here</Heading>
          <SubscriptionCarousel />
        </VStack>
      </VStack>
    </ScrollView>
  );
}
