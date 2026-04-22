import conexao from "../config/db.js";
import bcrypto from "bcryptjs";

export const listarUsuarios = async (req, res)=>{

    let conn;

    try{
        conn = await conexao.getConnection();

        const [usuarios] = await conn.query(`
            SELECT id, nome, email, criado_em FROM usuarios`)
            res.json(usuarios);
    } catch (error) {
        res.status(500).json({mensagem: "Erro ao listar usuarios", erro: error.mensagem})
    }finally{
        if(conn) conn.release();
    }
}