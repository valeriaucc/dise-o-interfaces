import React from 'react';
import { styled } from '../theme';
import { FiMenu } from 'react-icons/fi';

const Header = styled('header', {
  position: 'fixed',
  top: 0,
  left: 0,
  right: 0,
  height: '64px',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  padding: '0 $sectionPadding',
  backgroundColor: 'rgba(255,255,255,0.8)',
  backdropFilter: 'blur(20px)',
  boxShadow: '$glassNav',
  zIndex: 1000,
});

const Title = styled('h1', {
  margin: 0,
  fontSize: '$displayLg',
  fontFamily: '$headline',
  color: '$primary',
});

export const NavBar: React.FC<{ title: string }> = ({ title }) => {
  return (
    <Header>
      <Title>{title}</Title>
      <FiMenu size={24} color="var(--colors-primary)" />
    </Header>
  );
};
