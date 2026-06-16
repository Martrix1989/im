import { useState } from "react";

const App = () => {
  const [nombre, setNombre] = useState("");
  const [peso, setPeso] = useState("");
  const [estatura, setEstatura] = useState("");
  const [resultado, setResultado] = useState(null);
  const[estado, setEstado] = useState("");

  const calcular = (e) => {
    e.preventDefault();  /* evitar recarga de página */

    if (!nombre || !peso || !estatura) {
      alert("Por favor, complete todos los campos.");
    }

    const imc = peso / (estatura * estatura);
    let clasificacion;
    if (imc < 18.5) clasificacion = "Bajo peso";
    else if (imc < 25) clasificacion = "Peso normal";
    else if (imc < 30) clasificacion = "Sobrepeso";
    else clasificacion = "Obesidad";

    setResultado(imc.toFixed(2));
    setEstado(clasificacion);
  }

  const limpiar = () => {
    setNombre("");
    setPeso("");
    setEstatura("");
    setResultado(null);
    setEstado("");
  }

  const obtenerColor = () => {
    if (estado === "Peso normal") return "success";
    else if (estado === "Sobrepeso") return "warning";
    else if (estado === "Obesidad") return "danger";
    else return "secondary";
  }
  

  return (
    <div className="container my-5 ">
      <div className="row justify-content-center">
        <div className="col-md-6">
          <div className="card shadow">
            <div className="card-header bg-primary text-white">
              <h3 className="mb-0">Calculadora IMC</h3>
            </div>

            <div className="card-body">
              <form onSubmit={calcular}>
                {/* input para nombre */}
                <div className="mb-3">
                  <label className="form-label">Nombre: </label>
                  <input type="text" className="form-control" 
                  value={nombre} 
                  onChange={(e) => setNombre(e.target.value)} />
                </div>
                {/* input para peso */}
                <div className="mb-3">
                  <label className="form-label">Peso (kg): </label>
                  <input type="number"
                   className="form-control"
                   step={0.1}
                  value={peso}
                  onChange={(e) => setPeso(e.target.value)} />
                </div>

                {/* input para estatura */}
                <div className="mb-3">
                  <label className="form-label">Altura (m): </label>
                  <input type="number" className="form-control" step={0.01} 
                  value={estatura} 
                  onChange={(e) => setEstatura(e.target.value)} />
                </div>

                {/* boton para calcular */}
                <div className="d-flex gap-2">
                  <button className="btn btn-primary" type="submit">
                    Calcular
                  </button>
                  <button className="btn btn-secondary" type="button" onClick={limpiar}>
                    Limpiar
                  </button>
                </div>

              </form>
              {resultado && (
                <div className={`alert alert-${obtenerColor()} mt-4`}>
                  <h5>Resultado</h5>
                  <p><strong>Paciente:</strong> {nombre}</p>
                  <p><strong>IMC:</strong> {resultado}</p>
                  <p><strong>Estado:</strong> {estado}</p>
                </div>
              )}

            </div>
          
          </div>
        </div>
      </div>
    </div>
  )

}

export default App;