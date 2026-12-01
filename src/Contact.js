import React from 'react'
import "./contact.css"
export default function Contact() {
    return (
        <section id='Contact'>

            <span className="section-num">04. what's Next?</span>
            <h2>Get In Touch</h2>
            <div>
                <p>Although I’m not currently looking for any new opportunities, my inbox is always open. Whether you have a question or just want to say hi, I’ll try my best to get back to you! </p>
            </div>
            <div className="hexagon-btnss">
                <div className="hexagon-layerss shadow-layerss"></div>
                <div className="hexagon-layerss main-layerss">

                    <a href="#" className="letterss">Say Hello</a>
                </div>

            </div>
            <footer className='Designed-footer'>
                <div> <a href='https://github.com/shivanshshrivastava934?tab=repositories' className='Designer'>Designed & Built by Shivansh Shrivastava</a>
                </div>
                <div className='footer-icon'>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="feather feather-star"><title>Star</title><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
                    <span>8,296</span>

                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="feather feather-git-branch"><title>Git Fork</title><line x1="6" y1="3" x2="6" y2="15"></line><circle cx="18" cy="6" r="3"></circle><circle cx="6" cy="18" r="3"></circle><path d="M18 9a9 9 0 0 1-9 9"></path></svg>
                    <span>4,190</span>


                </div>





            </footer>



        </section>
    )
}
