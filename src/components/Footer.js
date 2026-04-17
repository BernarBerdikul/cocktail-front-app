import React from 'react';
import { useTranslation } from 'react-i18next';
import { AspectRatio, Container, Stack, Text, Anchor } from '@mantine/core';
import './Footer.css';

const Footer = () => {
  const { t } = useTranslation();
  
  return (
    <footer className="footer">
      <Container size="xl" py="md">
        <Stack gap="md">
          <AspectRatio ratio={16 / 9} maw={800} mx="auto">
            <iframe
              src="https://www.openstreetmap.org/export/embed.html?bbox=-0.1278%2C51.5074%2C-0.1215%2C51.5115&layer=mapnik&marker=51.5094,-0.1246"
              style={{ border: 0, width: '100%', height: '100%' }}
              title="Map"
              allowFullScreen
            />
          </AspectRatio>
          
          <Stack gap="xs" align="center">
            <Text size="sm" c="dimmed">
              {t('footer.copyright')}
            </Text>
            <Anchor
              href="https://www.thecocktaildb.com/"
              target="_blank"
              rel="noopener noreferrer"
              size="sm"
            >
              {t('footer.visitApi')}
            </Anchor>
          </Stack>
        </Stack>
      </Container>
    </footer>
  );
};

export default Footer;

