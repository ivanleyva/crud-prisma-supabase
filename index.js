
import * as dotenv from 'dotenv';
dotenv.config();

import express from 'express';
import { PrismaClient } from '@prisma/client';
import cors from 'cors'; 

const prisma = new PrismaClient();
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(cors()); 


//CRUD

app.get('/', (req, res) => {
    res.send('Servidor Express funcionando e integrado con Prisma.');
});

// METODO GET 
app.get('/pets', async (req, res) => {
    try {
        const pets = await prisma.pets.findMany();
        res.json(pets);
    } catch (error) {

        res.status(500).json({ error: 'No se pudieron obtener los registros de mascotas.' });
    }
});

// METODO PUT (UPDATE)
app.put('/pets/:id', async (req, res) => {
    const petId = parseInt(req.params.id);
    const { name } = req.body;

    if (!name) {
        return res.status(400).json({ error: 'El nombre es obligatorio para actualizar.' });
    }

    try {
        const updatedPet = await prisma.pets.update({
            where: { id: petId },
            data: { name: name },
        });
        res.json(updatedPet);
    } catch (error) {
        if (error.code === 'P2025') {
            return res.status(404).json({ error: `Mascota con ID ${petId} no encontrada.` });
        }
        res.status(500).json({ error: 'No se pudo actualizar el registro.' });
    }
});

// METODO POST (CREATE)
app.post('/pets', async (req, res) => {
    const { name } = req.body;

    if (!name) {
        return res.status(400).json({ error: 'El nombre de la mascota es requerido.' });
    }

    try {
        const newPet = await prisma.pets.create({
            data: { name: name },
        });
        res.status(201).json(newPet);
    } catch (error) {
        res.status(500).json({ error: 'No se pudo crear el registro de la mascota.' });
    }
});

// METODO DELETE
app.delete('/pets/:id', async (req, res) => {
    const petId = parseInt(req.params.id);

    try {
        await prisma.pets.delete({
            where: { id: petId },
        });
        res.status(204).send(); // 204 No Content para eliminación exitosa
    } catch (error) {
        if (error.code === 'P2025') {
            return res.status(404).json({ error: `Mascota con ID ${petId} no encontrada.` });
        }
        res.status(500).json({ error: 'No se pudo eliminar el registro.' });
    }
});

// INICIAMOS EL SERVIDOR
app.listen(PORT, async () => {
    console.log(`Servidor escuchando en http://localhost:${PORT}`);
    
    // **AQUI FORZAMOS LA CONEXION CON PRISMA DESDE QUE ARRANCA EXPRESS*
    try {
        await prisma.$connect();
        console.log('✅ Conexión a la base de datos establecida.');
    } catch (e) {
        
        console.error('❌ ERROR AL CONECTAR LA BASE DE DATOS:', e.message);
        console.warn('⚠️ Las peticiones a la base de datos (CRUD) pueden fallar hasta que la conexión se recupere.');
    }
});