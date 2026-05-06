import React from 'react';
import { styled } from '../theme';
import { FiMenu } from 'react-icons/fi';
import Link from 'next/link';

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

const NavLinks = styled('nav', {
  display: 'flex',
  gap: '20px',
  alignItems: 'center',
});

const NavLink = styled(Link, {
  fontSize: '$bodyLg',
  color: '$onBackground',
  textDecoration: 'none',
  '&:hover': {
    color: '$primary',
  },
});

export const NavBar: React.FC<{ title: string }> = ({ title }) => {
  return (
    <Header>
      <Title>{title}</Title>
      <NavLinks>
        <NavLink href="#">Mac</NavLink>
        <NavLink href="#">iPad</NavLink>
        <NavLink href="#">iPhone</NavLink>
        <NavLink href="#">Watch</NavLink>
        <NavLink href="#">AirPods</NavLink>
        <NavLink href="#">TV & Casa</NavLink>
        <NavLink href="#">Entretenimiento</NavLink>
        <NavLink href="#">Soporte</NavLink>
        <NavLink href="#">Dónde comprar</NavLink>
      </NavLinks>
      <FiMenu size={24} color="var(--colors-primary)" />
    </Header>
  );
};
