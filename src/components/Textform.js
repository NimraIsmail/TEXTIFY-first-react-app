import React, {useState} from 'react'


export default function Textform(props) {
  const [text, setText] = useState('');

const handleUpClick = ()=>{
  let newText = text.toUpperCase();
  setText(newText);
  props.showAlert("Converted to UpperCase", "success");
}

const handleLoClick = ()=>{
  let newText = text.toLowerCase();
  setText(newText);
  props.showAlert("Converted to LowerCase", "success");
}

const handleInClick = ()=>{
  let newText = text.split("").reverse().join("");
  setText(newText);
  props.showAlert("Text is Reversed", "success");
}

const handleClrClick = ()=>{
  let newText = "";
  setText(newText);
  props.showAlert("Text is Cleared", "success");
}

const handleCopyClick =()=>{
  navigator.clipboard.writeText(text);
  props.showAlert("Copied to clipboard", "success");
}

const handleRemoveSpaces = () =>{
  let newText = text.split(/[ ]+/);
  setText(newText.join(" ")); 
 props.showAlert("Extra spaces removed", "success");
}

  function handleOnChange(event) {
    setText(event.target.value);
  }

  return (
    <>
    <div className='container' style={{color: props.mode === 'light'?'black':'white'}}>
      <h3>{props.heading}</h3>
        <div className="mb-3">
          <textarea className="form-control" id="myBox" onChange={handleOnChange} style={{backgroundColor: props.mode === 'light'?'white':'#636268',color: props.mode === 'light'?'#636268':'white'}}
           value={text} rows="8"></textarea>
        </div>
      <button className='btn btn-primary mx-1 my-1' disabled={text.length === 0} onClick={handleUpClick}>Convert to uppercase</button>
      <button className='btn btn-primary mx-1 my-1' disabled={text.length === 0} onClick={handleLoClick}>Convert to lowercase</button>
      <button className='btn btn-primary mx-1 my-1' disabled={text.length === 0} onClick={handleInClick}>Reverse String</button>
      <button className='btn btn-primary mx-1 my-1' disabled={text.length === 0} onClick={handleCopyClick}>Copy Text</button>
      <button className='btn btn-primary mx-1 my-1' disabled={text.length === 0} onClick={handleRemoveSpaces}>Remove extra spaces</button>
      <button className='btn btn-primary mx-1 my-1' disabled={text.length === 0} onClick={handleClrClick}>Clear</button>
    </div>
    <div className="container my-3" style={{color: props.mode === 'light'?'black':'white'}}>
      <h1>Your text summary:</h1>
      <p>{text.split(/\s+/).filter((element)=>{return element.length !== 0}).length} words and {text.length} characters</p>
      <p>{0.008 * text.split(" ").filter((element)=>{return element.length !== 0}).length} minutes read</p>
      <h2>Preview</h2>
      <p>{text.length>0?text:"Nothing to preview"}</p>
    </div>
    </>
  )
}
