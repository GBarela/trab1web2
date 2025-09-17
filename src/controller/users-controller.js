import { getUserById, insertUser, updateUser, deleteUser } from "../config/db.js";
import { parse } from 'json2csv';
import { select } from "../config/db.js"



export function deletaUsuario(req, res) {
    const { id } = req.body;
    const user = getUserById(id);
    if (!user) {
        return res.redirect('/users/lista?erro=UsuarioNaoEncontrado');
    }
    if (user.role === 'ADMIN') {
        return res.redirect('/users/lista?erro=AdminNaoPodeSerExcluido');
    }
    deleteUser(id);
    return res.redirect('/users/lista');
}

export function mostraPaginaEdicaoUsuario(req, res) {
    const id = req.query.id;
    if (!id) return res.status(400).send('ID não informado');
    const user = getUserById(id);
    if (!user) return res.status(404).send('Usuário não encontrado');
    res.render('users-edit', { user });
}

export function exportaUsuariosCSV(req, res) {
    const users = select();
    const fields = ['id', 'name', 'username', 'email', 'status', 'role', 'created_at'];
    const opts = { fields };
    try {
        const csv = parse(users, opts);
        res.header('Content-Type', 'text/csv');
        res.attachment('usuarios.csv');
        return res.send(csv);
    } catch (err) {
        return res.status(500).send('Erro ao exportar CSV');
    }
}

export function mostraListaUsuarios(req, res) {
    const { role, status, order, erro } = req.query;
    const filter = {};
    if (role) filter.role = role;
    if (status) filter.status = status;
    const orderParam = order || 'newest';
    const dados = select(filter, orderParam);
    res.render('users-lista', {
        dados,
        filtroRole: role || '',
        filtroStatus: status || '',
        filtroOrder: orderParam,
        erro: erro || undefined
    });
}

export function mostraPaginaCriacaoUsuario(req, res) {
    res.render('users-create');
}


export function atualizaUsuario(req, res) {
    const { id, name, username, email, password, status, role } = req.body;
    const user = { 
        id, 
        name, 
        username, 
        email, 
        password, 
        status, 
        role 
    };
    updateUser(user);
    res.redirect('/users/lista');
}

export function criaUsuario(req, res) {
    const { name, username, email, password, status, role } = req.body;
    const user = {
        name,
        username,
        email,
        password,
        status,
        role
    };
    insertUser(user);
    res.redirect('/users/lista');
}

