import React, { useRef, useState } from 'react'
import './ImageGenerator.css'

const ImageGenerator = () => {

    const [image_url, setImage_url] = useState("/")
    let inputRef = useRef(null)
    const [loading, setLoading] = useState(false)

    const imageGenerator = async () => {
        if(inputRef.current.value === "") {
            return 0
        }
        setLoading(true)
        const response = await fetch(
            "https://api.openai.com/v1/images/generations",
            {
                method: "POST",
                headers: {
                    "Content-Type":"application/json",
                     Authorization:
                    "Bearer PEGUE A SUA CHAVE COM O SEU USUARIO EM https://platform.openai.com/settings/organization/api-keys E COLE AQUI ",
                    "User-Agent": "Chrome",                   
                },
            body:JSON.stringify({
                prompt: `${inputRef.current.value}`,
                n:1,
                size: "512x512",                
            }),
            
            } 
        );
        let data = await response.json()
        if (data.error) {
  console.error("Erro da API:", data.error.message);
  alert("Erro ao gerar imagem: " + data.error.message);
  return;
}

if (data.data && data.data.length > 0) {
  setImage_url(data.data[0].url);
} else {
  console.error("Nenhuma imagem retornada:", data);
  alert("Nenhuma imagem foi gerada, tente outro prompt.");
}
        let data_array = data.data
        setImage_url(data_array[0].url)
        setLoading(false)
    }


  return (
    <div className='ai-image-generator'>
      <div className="header">Gerar Imagem <span>Com IA</span></div>
      <div className="img-loading">
        <div className="image"><img src={image_url === "/" ? "default_image" : image_url} alt='' /></div>
        <div className="loading">
          <div className={loading?"loading-bar-full":"loading-bar"}></div>
          <div className={loading?"loading-text":"display-none"}>Gerando Imagem...</div>
        </div>
      </div>
      <div className="search-box">
        <input type='text' ref={inputRef} className='search-input' placeholder='Descreva como voce quer a imagem' />
        <div className="generate-btn" onClick={() => {imageGenerator()}}>Gerar Imagem</div>
      </div>
    </div>
  )
}

export default ImageGenerator
