fetch("posts.json")
  .then(res => res.json())
  .then(posts => {
    const container = document.getElementById("posts-container");

    posts.forEach(post => {
      const section = document.createElement("section");
      section.classList.add("bloco-editorial");

      // Título
      const h2 = document.createElement("h2");
      h2.classList.add("titulo-editorial");
      h2.textContent = post.titulo;

      // Galeria
      const gallery = document.createElement("div");
      gallery.classList.add("gallery");

      if (post.tipoGaleria === "horizontal") {
        gallery.classList.add("gallery-horizontal");
      }

      post.imagens.forEach(src => {
        const img = document.createElement("img");
        img.src = src;
        gallery.appendChild(img);
      });

      // Texto
      const texto = document.createElement("div");
      texto.classList.add("texto-editorial");

      post.texto.forEach(paragrafo => {
        const p = document.createElement("p");
        p.textContent = paragrafo;
        texto.appendChild(p);
      });

      // Montagem
      section.appendChild(h2);
      section.appendChild(gallery);
      section.appendChild(texto);

      container.appendChild(section);
    });
  });

