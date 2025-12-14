import React from 'react';
import PropTypes from 'prop-types';
import './ListaSuspensa.css';

const ListaSuspensa = (props) => {
  return (
    <div className="lista-suspensa">
      <label htmlFor="">{props.label}</label>
      <select
        onChange={(e) => props.handleAltered(e.target.value)}
        required={props.required}
        value={props.valor}
      >
        {/* ❌ CORREÇÃO AQUI: <options> → <option> */}
        <option value="">Selecione...</option>
        {props.itens.map((item) => (
          <option key={item} value={item}>
            {item}
          </option>
        ))}
      </select>
    </div>
  );
};

ListaSuspensa.propTypes = {
  label: PropTypes.string.isRequired,
  itens: PropTypes.arrayOf(PropTypes.string).isRequired,
  obrigatorio: PropTypes.bool,
  required: PropTypes.bool,
  valor: PropTypes.string,
  handleAltered: PropTypes.func.isRequired,
};

ListaSuspensa.defaultProps = {
  required: false,
  valor: '',
};

export default ListaSuspensa;
