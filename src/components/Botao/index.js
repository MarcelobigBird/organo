import React from 'react';
import PropTypes from 'prop-types';
import './Botao.css';

const Botao = (props) => {
  return <button className="botao">{props.children}</button>;
};

Botao.propTypes = {
  children: PropTypes.node, // Pode ser string, elemento, número, etc.
};

export default Botao;
