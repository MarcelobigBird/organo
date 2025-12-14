import React from 'react';
import PropTypes from 'prop-types';
import Colaborador from '../Colaborador';
import './Time.css';

const Time = (props) => {
  const css = { backgroundColor: props.corSecundaria };
  return (
      (props.colaboradores.length > 0) ? <section className="time" style={css}>
      <h3 style={{ borderColor: props.corPrimaria }}>{props.nome}</h3>
      <div className="colaboradores">
      {props.colaboradores.map((colaborador) => <Colaborador key={colaborador.nome} nome={colaborador.nome} cargo={colaborador.cargo} imagem={colaborador.imagem} corDeFundo={props.corPrimaria}/>)}
      </div>
    </section>
      : ""


  );
};

Time.propTypes = {
  nome: PropTypes.string.isRequired,
  corPrimaria: PropTypes.string.isRequired,
  corSecundaria: PropTypes.string.isRequired,
  colaboradores: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
      nome: PropTypes.string.isRequired,
      cargo: PropTypes.string.isRequired,

    })
  ).isRequired,
};

export default Time;
