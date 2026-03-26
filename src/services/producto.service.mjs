import connect from "../middlewares/db.mjs";

async function obtenerRegistros() {
  const db = await connect();
  try {
    const [rows] = await db.execute("SELECT * FROM productos");
    return Promise.resolve(rows);
  } catch (error) {
    console.log("Error:", error);
    return Promise.reject("Ocurrió un error al intentar obtener los datos");
  } finally {
    db.end();
  }
}

async function crearRegistro(nombre) {
  const db = await connect();
  try {
    const [result] = await db.execute("INSERT INTO productos (nombre) VALUES (?)", [nombre]);
    console.log("Insertado: ", result);
    return Promise.resolve("OK");
  } catch (error) {
    console.log("Error:", error);
    return Promise.reject("Ocurrió un error al intentar crear el registro");
  } finally {
    db.end();
  }
}

async function editarRegistro(id, nombre) {
  const db = await connect();
  try {
    const [result] = await db.execute("UPDATE productos SET nombre = ? WHERE id = ?", [nombre, id]);
    console.log("Editado: ", result);
    return Promise.resolve("OK");
  } catch (error) {
    console.log("Error:", error);
    return Promise.reject("Ocurrió un error al intentar editar registros");
  } finally {
    db.end();
  }
}

async function eliminarRegistro(id) {
  const db = await connect();
  try {
    const [result] = await db.execute("DELETE FROM productos WHERE id = ?", [id]);
    console.log("Eliminado: ", result);
    return Promise.resolve("OK");
  } catch (error) {
    console.log("Error:", error);
    return Promise.reject("Ocurrió un error al intentar eliminar el registro");
  } finally {
    db.end();
  }
}

export default { obtenerRegistros, crearRegistro, editarRegistro, eliminarRegistro };