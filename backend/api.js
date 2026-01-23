require('http')
.createServer((r,s)=>{
  if(r.url=='/products')
    s.end('[{"id":1,"name":"Pizza"}]')
})
.listen(3000)
