import { useState, type ChangeEvent } from "react";
  
function App () {
    const [formData, setFormData] = useState({
        imiePostaci: "",
        rasaPostaci: "",
        klasaPostaci: "",
        poziomPostaci: 1,
        opisPostaci: "",
        publicznaPostac: true
    });

    function handleChange(event: any) {
        const { name, value } = event.target;

        setFormData (prev => ({
            ...prev,
            [name] : value
        }));
    }

    function handleSubmit(event: any) {
        event.preventDefault();
        console.log(formData);
    }

    function validateForm(event: any) {
        if (formData.imiePostaci.trim().length < 3 || formData.imiePostaci.trim().length > 20) {
            alert("Imie postaci powinno się mieścić w przedziale 3-20 znaków");
            return false;
        }
        if (formData.poziomPostaci < 1 || formData.poziomPostaci > 100) {
            alert("Poziom postaci powinien się mieścić w przedziale 1-100");
            return false;
        }
        if (formData.opisPostaci.length > 200) {
            alert("Opis postaci nie powinien być dłuższy niż 200 znaków")
            return false;   
        }
        else {
            handleSubmit(event) 
        }
    }

    function czyszczenie() {
        setFormData({
            imiePostaci: "",
            rasaPostaci: "",
            klasaPostaci: "",
            poziomPostaci: 1,
            opisPostaci: "",
            publicznaPostac: true
        });
    }
    
    return (
        <form onSubmit={handleSubmit}>
            <label htmlFor="imiePostaci">Podaj imie postaci </label>
            <input
                type="text"
                value={formData.imiePostaci}
                id = "imiePostaci"
                name = "imiePostaci"
                // onChange={(event) => {
                //     handleChange(event);
                //     validateForm(event);
                // }}
                onChange={handleChange}
                required
            />

            <br />

            <label htmlFor="rasaPostaci">Podaj rase postaci </label>
            <select
                id="rasaPostaci"
                name="rasaPostaci"
                value={formData.rasaPostaci}    
                onChange={handleChange}
                required
            >
                <option hidden>=== Wybierz opcje ===</option>
                <option value="Czlowiek">Człowiek</option>
                <option value="Elf">Elf</option>
                <option value="Krasnolud">Krasnolud</option>
                <option value="Ork">Ork</option>
            </select>

            <br />

            <label htmlFor="rasaPostaci">Podaj klase postaci </label>
            <select
                id="klasaPostaci"
                name="klasaPostaci"
                value={formData.klasaPostaci}
                onChange={handleChange}
                required
            >
                <option hidden>=== Wybierz opcje ===</option>
                <option value="Wojownik">Wojownik</option>
                <option value="Mag">Mag</option>
                <option value="Lucznik">Łucznik</option>
            </select>

            <br />

            <label htmlFor="imiePostaci">Podaj poziom postaci </label>
            <input
                type="number"
                value={formData.poziomPostaci}
                id = "poziomPostaci"
                name = "poziomPostaci"
                onChange={handleChange}
            />

            <br />

            <label htmlFor="opisPostaci">Podaj opis postaci</label>
            <textarea 
                id="opisPostaci"
                name="opisPostaci"
                value={formData.opisPostaci}
                onChange={handleChange}
            >
            </textarea>

            <br />

            <label htmlFor="publicznaPostac">Czy postać ma być publiczna?</label>
            <input 
                type="checkbox"
                id="publicznaPostac" 
                name="publicznaPostac"
                checked={formData.publicznaPostac}
                onChange={handleChange}
            />

            <br />

            <button
                type="button"
                onClick={validateForm}
            >
                Utwórz postać
            </button>

            <button
                type="button"
                onClick={czyszczenie}
            >
                Wyczyść
            </button>
        </form>
        
    );
}

export default App;