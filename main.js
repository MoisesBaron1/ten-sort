
    // Generar 10 inputs
    const inputContainer = document.getElementById("inputs");
    for (let i = 0; i < 10; i++) {
      let input = document.createElement("input");
      input.type = "number";
      input.id = "num" + i;
      input.value = Math.floor(Math.random() * 100); // relleno aleatorio
      inputContainer.appendChild(input);
    }

    function tenSort(arr) {
      let swap;
      function compare(i, j) {
        if (arr[i] > arr[j]) {
          swap = arr[i];
          arr[i] = arr[j];
          arr[j] = swap;
        }
      }
      // Sorting network (29 comparaciones mínimas para 10 elementos)
      compare(0, 5); compare(1, 6); compare(2, 7); compare(3, 8); compare(4, 9);
      compare(0, 3); compare(5, 8); compare(1, 4); compare(6, 9); compare(0, 2);
      compare(7, 9); compare(1, 3); compare(6, 8); compare(0, 1); compare(7, 8);
      compare(2, 5); compare(3, 6); compare(4, 7); compare(1, 2); compare(3, 5);
      compare(4, 6); compare(2, 4); compare(5, 7); compare(3, 4); compare(6, 7);
      compare(2, 3); compare(4, 5); compare(6, 7); compare(5, 6);
      return arr;
    }

    function ordenar() {
      let numeros = [];
      for (let i = 0; i < 10; i++) {
        numeros.push(parseInt(document.getElementById("num" + i).value));
      }
      let ordenados = tenSort(numeros);
      document.getElementById("resultado").innerText =
        "Ordenado: " + ordenados.join(", ");
    }
