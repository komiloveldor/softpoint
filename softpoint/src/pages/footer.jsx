import '../style/footer.css'

const Footer = () => {
   return (
      <footer className='footer'>
         <div className='softpoint'>
            <div>
               <img src="./public/images/footer/softpoint.png" alt="" />
            </div>

            <div className='cd'>
               Software with new look. Live <br /> the life that you expect.
            </div>
         </div>
         <div className='footer-text'>
            <h1>Useful link</h1>
            <h4>Behance</h4>
            <h5>Dribbble</h5>
         </div>
         <div className='footer-text'>
            <h1>Support</h1>
            <h4>Conditions</h4>
            <h5>Privecy and policy</h5>
         </div>
         <div className='footer-text'>
            <h1>Contact us</h1>
            <h4 >(773) 217-8810</h4>
            <h5>Downers Grove, IL 60515</h5>
         </div>
      </footer>
   )
}

export default Footer