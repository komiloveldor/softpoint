import '../style/plan.css'

const Plan = () => {
  return (
    <div className='plan'>
      <div className='up'>
        <h2>
          Best Pricing Plan
        </h2>

        <p>
          Empowering the Internet Generation. Driving the Communication Revolution. <br />
          Technology at the speed of life. Empowered by Innovation.
        </p>



        <div className='rejim'>
          <h3>
            Monthly
          </h3>

          <div>
            <div>
              <img className='rejim-img' src="./public/images/rejim.png" alt="" />
            </div>

            <div>
              <img className='rejim-ikki' src="./public/images/rejim-ikki.png" alt="" />
            </div>


          </div>

          <h3>
            Quarterly
          </h3>
        </div>

        <img className='discount' src="./public/images/Discount.png" alt="" />

        <img className='place-bar' src="./public/images/Price bar.png" alt="" />

      </div>


      <div className='kartalar'>

        <div>
          <img className='malla-top' src="./public/images/malla-top.png" alt="" />
        </div>
        <div className='cards'>
          <div className='cards-left'>
            <h1>
              BASIC PLAN
            </h1>

            <h4>$0</h4>

            <div className='lines'>
              <div className='line'>
                <img className='ok' src="./public/images/ok.png" alt="" />
                <div className='text'>
                  <div>
                    <h5>Limited Acess Library</h5>
                  </div>
                  <div>
                     <h6>Yes</h6>
                  </div>
                
               
                </div>
              </div>
              <div className='line'>
                <img src="./public/images/ok.png" alt="" />
                <div className='text'>
                  <div>
                     <h5>100+ HTML UI Elements</h5>
                  </div>
               <div>
                  <h6>No</h6>
               </div>
              
                </div>
              </div>
              <div className='line'>
                <img src="./public/images/ok.png" alt="" />
                <div className='text'>
                  <div>
                    <h5>Hotline Support 24/7</h5>
                  </div>
                  <div>
                     <h6>No</h6>
                  </div>
                
               
                </div>
              </div>
              <div className='line'>
                <img src="./public/images/ok.png" alt="" />
                <div className='text'>
                  <div>
                    <h5>API & extension support</h5>
                  </div>
                  <div>
                     <h6>No</h6>
                  </div>
                
               
                </div>
              </div>
            </div>

            <button className='left-button'>
              Buy Plan
            </button>
          </div>
          <div className='cards-mid'>
            <h1>
              PREMIUM PLAN
            </h1>

            <h4>$130</h4>

            <div className='lines'>
              <div className='line'>
                <img src="./public/images/ok.png" alt="" />
                <div className='text'>
                <h5>Limited Acess Library</h5>
                <h6>Yes</h6>
                </div>
              </div>
              <div className='line'>
                <img src="./public/images/ok.png" alt="" />
                <div className='text'>
                <h5>100+ HTML UI Elements</h5>
                <h6>Yes</h6>
                </div>
              </div>
              <div className='line'>
                <img src="./public/images/ok.png" alt="" />
                <div className='text'>
                <h5>Hotline Support 24/7</h5>
                <h6>No</h6></div> 
                </div>
              <div className='line'>
                <img src="./public/images/ok.png" alt="" />
                <div className='text'>
                <h5>API & extension support</h5>
                <h6>No</h6>
                </div>
              </div>
            </div>

            <button className='mid-button'>
              Buy Plan
            </button>
          </div>
          <div className='cards-right'>
            <h1>
              ULTIMATE PLAN
            </h1>

            <h4>$210</h4>

            <div className='lines'>
              <div className='line'>
                <img src="./public/images/ok.png" alt="" />
                <div className='text'>
                <h5>Limited Acess Library</h5>
                <h6>Yes</h6>
                </div>
              </div>
              <div className='line'>
                <img src="./public/images/ok.png" alt="" />
                <div className='text'>
                <h5>100+ HTML UI Elements</h5>
                <h6>Yes</h6>
                </div>
              </div>
              <div className='line'>
                <img src="./public/images/ok.png" alt="" />
                <div className='text'>
                <h5>Hotline Support 24/7</h5>
                <h6>Yes</h6>
                </div>
              </div>
              <div className='line'>
                <img src="./public/images/ok.png" alt="" />
                <div className='text'>
                <h5>API & extension support</h5>
                <h6>Yes</h6>
                </div>
              </div>
            </div>

            <button className='right-button'>
              Buy Plan
            </button>
          </div>
        </div>

        <div>
          <img className='yashil-top' src="./public/images/yashil-top.png" alt="" />
        </div>

      </div>



    </div>

  )
}

export default Plan