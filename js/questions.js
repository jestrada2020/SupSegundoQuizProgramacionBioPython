// Respuestas correctas para el Quiz BioPython Modificado - 30 Preguntas
const correctAnswers = {
          // Preguntas Básicas (1 punto cada una) - 15 preguntas
          q1: ["return", "else"],   // dostramos: return x**2, else
          q2: ["App", "ui", "page_fluid", "server", "@output", "App"],   // Aplicación Shiny completa
          q3: ["if", "x", "elif", "2*x"],   // trestramos: if, x, elif, 2*x
          q4: ["h2", "-10", "render", "input.n()"],   // Aplicación trestramos: h2, -10, render, input.n()
          q5: ["if", "+", "elif", "0"],   // cuatrotramos: if, +, elif, 0
          q6: ["tres", "input_slider", "text", "cuatrotramos"],   // Aplicación cuatrotramos
          q7: ["if", "Positivo", "Negativo", "else"],   // clasificar_numero
          q8: ["clasificardor", "-10", "output", "input.n()"],   // Aplicación clasificar_numero
          q9: ["if", "18", "Mayor", "else"],   // es_mayor_de_edad
          q10: ["edades", "0", "50", "input.n()"],   // Aplicación es_mayor_de_edad
          q11: ["array", "i", "append", "tolist"],   // Arrays básico
          q12: ["remove", "len", "index", "count"],   // Listas y tuplas
          q13: ["[0]", "[-1]", "1", "mi_tupla"],   // Tuplas: acceso a elementos
          q14: ["elementos", "-4", "render", "mi_tupla"],   // Aplicación Shiny tuplas
          q15: ["list", "1", "tuple", "nueva_tupla"],   // Tuplas: inmutabilidad
          q16: ["reactive", "Value", "list", "tuple"],   // Aplicación Shiny modificación tuplas
          q17: ["extend", "remove", "enumerate", "valor"],   // Listas avanzadas
          q18: ["f", "itemsize", "pop", "len"],   // Arrays con tipos
          q19: ["np", "shape", "ndim", "**"],   // Vectores NumPy
          q20: ["tolist", "extend", "tuple", "::2"],   // Estructuras combinadas
          q21: ["Múltiples", "input_select", "text", "valor"],   // Aplicación múltiples funciones
          q22: ["numeros", "sum", ":", "else"],   // Análisis de datos
          q23: ["18", "Adulto", "2", "valor_procesado"],   // Función edad y número
          q24: ["f", "enumerate", "len", "%"],   // List comprehensions
          q25: ["array", "typecode", "append", "len"],   // Arrays vs listas
          q26: ["shape", "ndim", "dtype", "size"],   // Vectores NumPy propiedades
          q27: ["index", "count", "10", "ValueError"],   // Tuplas métodos
          q28: ["Datos", "input_text", "float", "split"],   // Aplicación análisis datos
          q29: ["array", "extend", "::2", "sum"],   // Estructuras combinadas avanzadas
          q30: ["18", "output_text", "text", "procesar_edad_y_numero"]   // Aplicación final
        };
        
        // Valores de puntos para cada pregunta (Total: 50 puntos)
        const pointValues = {
          // Preguntas básicas (1 punto cada una) - 15 preguntas = 15 puntos
          q1: 1, q2: 1, q3: 1, q4: 1, q5: 1, q6: 1, q7: 1, q8: 1, q9: 1, q10: 1,
          q11: 1, q12: 1, q13: 1, q14: 1, q15: 1,
          // Preguntas intermedias (2 puntos cada una) - 12 preguntas = 24 puntos
          q16: 2, q17: 2, q18: 2, q19: 2, q20: 2, q21: 2, q22: 2, q23: 2, q24: 2, q25: 2, q26: 2, q27: 2,
          // Preguntas avanzadas (3-4 puntos cada una) - 3 preguntas = 11 puntos
          q28: 4, q29: 3, q30: 4
        };