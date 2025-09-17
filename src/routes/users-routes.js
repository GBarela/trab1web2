
import { Router } from "express"
import { mostraListaUsuarios, mostraPaginaCriacaoUsuario, criaUsuario, exportaUsuariosCSV, mostraPaginaEdicaoUsuario, atualizaUsuario, deletaUsuario } from "../controller/users-controller.js";

const usersRouter = Router();

usersRouter.get('/exporta-csv', exportaUsuariosCSV);

const respostaPadrao = (req, res) => { res.send("FUNCIONA") };

usersRouter.get('/lista',  mostraListaUsuarios);

usersRouter.get('/criar',  mostraPaginaCriacaoUsuario);
usersRouter.post('/criar', criaUsuario);

usersRouter.get('/edit',   mostraPaginaEdicaoUsuario);
usersRouter.post('/edit',  atualizaUsuario);

usersRouter.post('/delete', deletaUsuario);

export  { usersRouter }