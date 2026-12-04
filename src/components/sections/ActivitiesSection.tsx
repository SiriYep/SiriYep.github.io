import { Box, Container, Flex, Heading, HStack, Icon, SimpleGrid, Text, VStack, useColorModeValue } from '@chakra-ui/react'
import { useTranslation } from 'react-i18next'
import type { IconType } from 'react-icons'
import { FaCamera, FaUsers } from 'react-icons/fa'
import { GiShuttlecock } from 'react-icons/gi'
import { useLocalizedData } from '@/hooks/useLocalizedData'

export interface ActivitiesData {
  title: string
  groups: {
    id: string
    icon: string
    label: string
    items: { role: string; org: string }[]
  }[]
}

const icons: Record<string, IconType> = {
  leadership: FaUsers,
  badminton: GiShuttlecock,
  photography: FaCamera,
}

// Student leadership and interests beyond research, mirroring the CV's
// additional-information section. Content lives in content/site.json
// (activities) for each language.
const ActivitiesSection: React.FC = () => {
  const { i18n } = useTranslation()
  const { siteConfig } = useLocalizedData()
  const data = (siteConfig as { activities?: ActivitiesData }).activities
  const isZh = i18n.language.startsWith('zh')

  const accentGradient = useColorModeValue(
    'linear(112deg, #ef6a38, #c44fbf, #3a5fd9)',
    'linear(112deg, #f0854e, #d76ad4, #8aa2f2)',
  )
  const cardBg = useColorModeValue('rgba(255,255,255,0.55)', 'rgba(255,255,255,0.03)')
  const iconBg = useColorModeValue('rgba(196,79,191,0.10)', 'rgba(215,106,212,0.14)')
  const iconColor = useColorModeValue('#a8439f', '#e08ade')

  if (!data?.groups?.length) return null

  return (
    <Box w="full">
      <Container maxW={["full", "full", "7xl"]} px={[2, 4, 8]}>
        <Flex align="center" gap={3} mb={5}>
          <Text as="span" fontFamily="mono" fontWeight="700" color="prompt" fontSize="lg" lineHeight="1">$</Text>
          <Heading as="h2" size="md" fontFamily="mono" letterSpacing="-0.01em">{data.title}</Heading>
          <Box flex="1" h="1px" bgGradient="linear(to-r, var(--border-strong), transparent)" />
        </Flex>

        <SimpleGrid columns={{ base: 1, md: data.groups.length }} spacing={[3, 4]}>
          {data.groups.map((group) => (
            <Box
              key={group.id}
              position="relative"
              overflow="hidden"
              px={[4, 5]}
              py={[4, 5]}
              bg={cardBg}
              border="1px solid"
              borderColor="var(--border-color)"
              borderRadius="12px"
              boxShadow="var(--shadow-card)"
            >
              <Box position="absolute" top={0} left={0} right={0} h="3px" bgGradient={accentGradient} opacity={0.85} />
              <HStack spacing={2.5} mb={4} align="center">
                <Flex
                  w="30px"
                  h="30px"
                  align="center"
                  justify="center"
                  borderRadius="8px"
                  bg={iconBg}
                  flexShrink={0}
                >
                  <Icon as={icons[group.icon] ?? FaUsers} boxSize="15px" color={iconColor} />
                </Flex>
                <Text
                  fontFamily={isZh ? 'body' : 'mono'}
                  color="textPrimary"
                  textTransform={isZh ? 'none' : 'uppercase'}
                  letterSpacing={isZh ? '0.08em' : '0.1em'}
                  fontSize={{ base: '0.75rem', md: '0.8125rem' }}
                  fontWeight="700"
                  lineHeight="1.4"
                >
                  {group.label}
                </Text>
              </HStack>

              <VStack spacing={3} align="stretch">
                {group.items.map((item) => (
                  <Box key={`${item.role}-${item.org}`} pl={3} borderLeft="2px solid" borderColor="var(--border-strong)">
                    <Text fontSize="sm" fontWeight="semibold" color="textPrimary" lineHeight="short">
                      {item.role}
                    </Text>
                    <Text mt={0.5} fontSize="xs" color="textMuted" lineHeight="short">
                      {item.org}
                    </Text>
                  </Box>
                ))}
              </VStack>
            </Box>
          ))}
        </SimpleGrid>
      </Container>
    </Box>
  )
}

export default ActivitiesSection
