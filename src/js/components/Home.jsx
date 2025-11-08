
import React, { useState } from "react";


//create your first component
const Home = () => {
	const [color, setColor] = useState("");

	function añadirSelected(newColor) {
		setColor(newColor);
	}

	return (
		<div className="container semaforo">
			<button
				onClick={() => añadirSelected('rojo')}
				className={`rojo ${color === 'rojo' ? 'selected' : ''}`} >
				<div className="rojo"><div className="msj">No siga cabrón</div></div>
			</button>

			<button
				onClick={() => añadirSelected('amarillo')}
				className={`amarillo ${color === 'amarillo' ? 'selected' : ''}`}
			>
				<div className="amarillo"><div className="msj">Calma papi, tranquilo</div></div>
			</button>

			<button
				onClick={() => añadirSelected('verde')}
				className={`verde ${color === 'verde' ? 'selected' : ''}`}
			>
				<div className="verde"><div className="msj">Dale con todo!</div></div>
			</button>
		</div>
	);
};

export default Home;