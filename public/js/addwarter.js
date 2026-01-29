function addwarter(){
    const inpt1 = document.getElementById('i1')
    const inpt2 = document.getElementById('i2')
    const inpt3 = document.getElementById('i3')
    const inpt4 = document.getElementById('i4')

    const name = inpt1.value.trim()
    const price = inpt2.value.trim()
    const stock = inpt3.value.trim()
    const des = inpt4.value.trim()
     
    if(!name || !price || !stock || !des) return alert("กรอกให้ครบ")
    axios.post('/api/warter',{name : name , price : price , stock : stock , des : des })
      .then(res=>{
        inpt1.value = ""
        inpt2.value = ""
        inpt3.value = ""
        inpt4.value = ""
        window.location.href ="/"
      })
}

function goPage(url){ window.location.href = url}