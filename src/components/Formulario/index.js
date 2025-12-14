import React from 'react';
import PropTypes from 'prop-types';
import CampoTexto from '../CampoTexto';
import ListaSuspensa from '../ListaSuspensa';
import './Formulario.css';
import Botao from '../Botao';

const Formulario = (props) => {
  const [nome, setNome] = React.useState('');
  const [cargo, setCargo] = React.useState('');
  const [imagem, setImagem] = React.useState('');
  const [time, setTime] = React.useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    props.registeredCollaborator({
      nome,
      cargo,
      imagem,
      time,
    })
    setNome('');
    setCargo('');
    setImagem('');
    setTime('');
  };

  return (
    <section className="formulario">
      <form onSubmit={handleSubmit}>
        <h2>Preencha os dados para criar o card do colaborador</h2>
        <CampoTexto
          valor={nome}
          handleAltered={(valor) => setNome(valor)}
          obrigatorio={true}
          label="Nome"
          placeholder="Digite seu nome"
        />
        <CampoTexto
          valor={cargo}
          handleAltered={(valor) => setCargo(valor)}
          obrigatorio={true}
          label="Cargo"
          placeholder="Digite seu cargo"
        />
        <CampoTexto
          valor={imagem}
          handleAltered={(valor) => setImagem(valor)}
          label="Imagem"
          placeholder="Digite o endereço da imagem"
        />
        <ListaSuspensa
          obrigatorio={true}
          label="Time"
          itens={props.times}
          valor={time}
          handleAltered={(valor) => setTime(valor)}
        />
        <Botao>Criar Card</Botao>
      </form>
    </section>
  );
};

Formulario.propTypes = {
  registeredCollaborator: PropTypes.func.isRequired,
  times: PropTypes.array.isRequired,
};

export default Formulario;
