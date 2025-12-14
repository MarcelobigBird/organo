import React from 'react';
import PropTypes from 'prop-types';
import './CampoTexto.css';

const CampoTexto = (props) => {


  const handleChange = (e) => {
    props.handleAltered(e.target.value);
  };

  return (
    <div className="campo-texto">
      <label htmlFor="form">{props.label}</label>
      <input
        value={props.valor}
        type="text"
        name="form"
        placeholder={`${props.placeholder}...`}
        id="form"
        required={props.obrigatorio}
        onChange={handleChange}
      />
    </div>
  );
};

CampoTexto.propTypes = {
  label: PropTypes.string.isRequired,
  placeholder: PropTypes.string.isRequired,
  obrigatorio: PropTypes.bool,
  valor: PropTypes.string, // Adicione esta linha
  handleAltered: PropTypes.func.isRequired, // Adicione esta linha
};

CampoTexto.defaultProps = {
  placeholder: 'Digite aqui...',
  obrigatorio: false,
  valor: '', // Valor padrão vazio
};

export default CampoTexto;
