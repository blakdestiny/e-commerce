import React from 'react'

export default function LatestOferrs() {
  return (
    <div className="container" style={{backgroundColor:"black", borderRadius:"20px", marginTop:20, marginBottom:20}}>
        <div className="col-md-8">
            <div className="text-left yh" style={{fontSize:"50px",fontFamily:"fantasy", padding:"30px", color:"white"}}>
                STAY UP TO DATE ABOUT<br /> OUR  LATEST OFFERS
            </div>
        </div>
        <div className="dacol col-md-4">
          <form className="form text-center" style={{ marginTop: "60px" }}>
  <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '10px' }}>
    <div style={{ display: 'grid', gridTemplateColumns:"1fr"}}>
    <input
      className="form-control"
      type="text"
      placeholder="Enter your username"
      aria-label="default input example"
      style={{marginBottom:10, borderRadius:"20px", padding:"10px 60px 10px 60px"  }}
    />
    <button type="button" className="btn btn-light" style={{borderRadius:"20px", padding:"10px 60px 10px 60px"}}>
      Subscribe to Newsletter
    </button>
    </div>
  </div>
</form>


        </div>
    </div>
  )
}
