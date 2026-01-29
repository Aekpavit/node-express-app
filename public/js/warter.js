
function loadwarter(){
    axios.get('/api/warter')
      .then(res => {
        const maindiv = document.getElementById('card-row')
        let html = ``
  
        res.data.warter.forEach(warter => {
          html += `
            <div class="col-md-4">
             <div class="card shadow-sm h-100">
                <div class="card-body d-flex align-items-center">
                <img src="/drink.png" class="drink-img me-3" alt="">
                    <div>
                        <h5 class="fw-bold mb-1">${warter.name}</h5>
                        <p class="mb-1">ราคาต่อแก้ว : ${warter.price} บาท</p>
                        <p class="text-muted mb-0">ประเภท : ${warter.des} </p>
                    </div>
                </div>
             </div>
            </div>
          `
        })
        maindiv.innerHTML = html
      })
  }
  
function loadcount(){
  axios.get('/api/countwarter')
  .then(res=>{
    document.getElementById('count').innerHTML = `จำนวนเมนู : ${res.data.total["COUNT(*)"]}`
  })
}

function search(){
  const value = document.getElementById('search').value.trim()
  if(value.trim() === ''){
    loadwarter()
    return
  }
  axios.get(`/api/seacrh?keyword=${value}`)
    .then(res => {
      const maindiv = document.getElementById('card-row')
      let html = ``

      if(res.data.length === 0){
        maindiv.innerHTML = `<p class="text-center text-muted">ไม่พบข้อมูล</p>`
        return
      }
      res.data.warter.forEach(warter => {
        html += `
          <div class="col-md-4">
            <div class="card shadow-sm h-100">
              <div class="card-body d-flex align-items-center">
                <img src="/drink.png" class="drink-img me-3">
                <div>
                  <h5 class="fw-bold mb-1">${warter.name}</h5>
                  <p class="mb-1">ราคาต่อแก้ว : ${warter.price} บาท</p>
                  <p class="text-muted mb-0">ประเภท : ${warter.des}</p>
                </div>
              </div>
            </div>
          </div>
        `
      })
      
      maindiv.innerHTML = html
    })
    .catch(err => {
      console.error(err)
      document.getElementById('card-row').innerHTML =
        `<p class="text-danger text-center">โหลดข้อมูลไม่สำเร็จ</p>`
    })
}


loadcount()
loadwarter()