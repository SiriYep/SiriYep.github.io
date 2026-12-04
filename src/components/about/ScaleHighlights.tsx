import { Box, HStack, SimpleGrid, Text, Wrap, WrapItem, useColorModeValue } from '@chakra-ui/react'

export interface ScaleHighlightsData {
  label: string
  stats: { value: string; unit: string; label: string }[]
  computeLabel: string
  compute: { vendor: string; models: string[] }[]
}

// Headline training-compute and data-scale figures, shown in the hero so the
// scale of the work is visible before any scrolling. Content lives in
// content/site.json (scaleHighlights) for each language.
const ScaleHighlights = ({
  data,
  accentGradient,
  isZh,
}: {
  data: ScaleHighlightsData
  accentGradient: string
  isZh: boolean
}) => {
  const headingColor = useColorModeValue('gray.800', 'white')
  const textColor = useColorModeValue('gray.600', 'gray.400')
  const tileBg = useColorModeValue('rgba(255,255,255,0.55)', 'rgba(255,255,255,0.03)')

  return (
    <Box w="full">
      <HStack spacing={2} mb={3} align="center">
        <Box w="24px" h="3px" bgGradient={accentGradient} borderRadius="full" flexShrink={0} />
        <Text
          fontFamily={isZh ? 'body' : 'mono'}
          color="textPrimary"
          textTransform={isZh ? 'none' : 'uppercase'}
          letterSpacing={isZh ? '0.08em' : '0.1em'}
          fontSize={{ base: '0.75rem', md: '0.8125rem' }}
          fontWeight="700"
          lineHeight="1.4"
        >
          {data.label}
        </Text>
      </HStack>

      <SimpleGrid columns={{ base: 2, md: 4 }} spacing={[2, 3]} w="full">
        {data.stats.map((stat) => (
          <Box
            key={`${stat.value}-${stat.label}`}
            px={[3, 4]}
            py={[2.5, 3]}
            bg={tileBg}
            border="1px solid"
            borderColor="var(--border-color)"
            borderRadius="12px"
            minW={0}
          >
            <HStack spacing={1.5} align="baseline">
              <Text
                as="span"
                fontFamily="mono"
                fontWeight="800"
                fontSize={['xl', '2xl', '1.75rem']}
                lineHeight="1"
                letterSpacing="-0.02em"
                bgGradient={accentGradient}
                bgClip="text"
              >
                {stat.value}
              </Text>
              <Text as="span" fontSize={['xs', 'sm']} fontWeight="700" color="accent" lineHeight="1">
                {stat.unit}
              </Text>
            </HStack>
            <Text mt={1.5} fontSize={{ base: '0.6875rem', md: 'xs' }} color={textColor} lineHeight="short">
              {stat.label}
            </Text>
          </Box>
        ))}
      </SimpleGrid>

      <Wrap mt={[2.5, 3]} spacingX={[3, 4]} spacingY={1.5} align="center">
        <WrapItem alignItems="center">
          <Text
            fontFamily={isZh ? 'body' : 'mono'}
            fontSize={{ base: '0.6875rem', md: 'xs' }}
            fontWeight="700"
            color="textSecondary"
            textTransform={isZh ? 'none' : 'uppercase'}
            letterSpacing={isZh ? '0.04em' : '0.08em'}
          >
            {data.computeLabel}
          </Text>
        </WrapItem>
        {data.compute.map((group) => (
          <WrapItem key={group.vendor} alignItems="center">
            <HStack spacing={1} flexWrap="wrap" rowGap={1}>
              <Text as="span" fontSize={{ base: '0.6875rem', md: 'xs' }} fontWeight="semibold" color={headingColor} mr={0.5}>
                {group.vendor}
              </Text>
              {group.models.map((model) => (
                <Text
                  as="span"
                  key={model}
                  px={1.5}
                  py="1px"
                  fontFamily="mono"
                  fontSize={{ base: '0.625rem', md: '0.6875rem' }}
                  color="var(--secondary-text)"
                  border="1px solid"
                  borderColor="var(--border-color)"
                  borderRadius="6px"
                  lineHeight="1.5"
                >
                  {model}
                </Text>
              ))}
            </HStack>
          </WrapItem>
        ))}
      </Wrap>
    </Box>
  )
}

export default ScaleHighlights
