import React from 'react'
import { Link } from 'react-router-dom'

function LandingPage() {
  return (
    <div>
      {/* landing part */}

    <section style={{width:'100%',height:'100vh',backgroundImage:"url('https://www.cpasitesolutions.com/cpa-websites/wp-content/uploads/2024/06/local-seo-for-bookeepers-1.png ')",backgroundAttachment:'fixed', backgroundPosition:'top', backgroundSize:'cover'}} className='container-fluid row align-items-center'>
    <div className='row'>
      <div className="col-md-4"></div>
      <div className="col-md-4 shadow border py-5 rounded mt-5 text-center" style={{backgroundColor:'rgba(255,255,255,0.5)'}}>
          <h3>
            Designed to get Hired. Your skills, your story, your next job - all in one.
          </h3>
          <Link to={'/resume'} className='btn text-white' style={{backgroundColor:'purple'}}>Make your Resume</Link>
      </div>
      <div className="col-md-4"></div>
    </div>

    </section>

      {/* tools */}

      <section className='m-5'>
        <h1 className='text-center'>Tools</h1>
        <div className='container row align-items-center'>
          <div className="col-md-6">
            <div className='my-3'>
                     <h4>Resume</h4>
                     <p>Create unlimited new resumes and easily edit them afterwards.</p>
                  </div>
                  <div className='my-3'>
                      <h4>Cover Letters</h4>
                      <p>Easily write professional cover letters.</p>
                  </div>
                  <div className='my-3'>
                    <h4>Jobs</h4>
                    <p>Automatically receive new and relevant job postings.</p>
                  </div>
                  <div className='my-3'>
                    <h4>Applications</h4>
                    <p>Effortlessly manage and track your job applications in an organized manner.</p>
                  </div>
          </div>
          <div className="col-md-6">
            <img className='img-fluid' src="https://cdn-images.zety.com/images/zety/landings/builder/resume-builder-jumbotron-image@3x.png " alt="" />
          </div>
        </div>
      </section>

      {/* image */}

    <section style={{height:'500px',width:'100%', backgroundImage:"url('https://www.icu.ac.jp/en/assets/img/academics/ph_gs_ma_01.jpg')", backgroundPosition:'center',backgroundSize:'cover'}}>

    </section>

      {/* testimony */}

      <section className='m-5'>
        <div className="row container">
          <h1 className='text-center my-5'>Testimony</h1>
          <div className="col-md-5 col-12">
            <h3 className='my-5'>Trusted by professionals worldwide.</h3>
            <p className='fs-5' style={{textAlign:'justify'}}>At LiveCareer, we don't just help you create résumés — we help you land the job. Whether you're a seasoned professional or just starting out, our tools are designed to get results.</p>
            <p className='fs-5' style={{textAlign:'justify'}}>In fact, users who used LiveCareer reported getting hired an average of 48 days faster.</p>
            <p className='fs-5' style={{textAlign:'justify'}}>Join thousands of job-seekers who've fast-tracked their careers with a résumé that truly stands out.</p>
          </div>
          <div className='col-md-1'></div>
          <div className="col-md-6 col-12">
            <div className='row'>
              <div className="col-3">
                <img src="https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&dpr=1&w=500" alt="person" width={'100%'}/>
              </div>
              <div className="col-3">
                <img src="https://media.istockphoto.com/id/511665566/photo/indian-businessman-smiling-portrait.jpg?s=612x612&w=0&k=20&c=WnH6-gcHYdF-FgAGK6CWe4T064Dx8WkrP6da9NhSG58=" alt="person" width={'100%'}/>
              </div>
              <div className="col-3">
                <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8cGVvcGxlfGVufDB8fDB8fHww&fm=jpg&q=60&w=3000" alt="person" width={'100%'}/>
              </div>
              <div className="col-3">
                <img src="https://media.istockphoto.com/id/89318649/photo/attractive-young-person-businessman.jpg?s=612x612&w=0&k=20&c=uhmJnbpU1JmhSYY9hNosPopMK-mhCDiIuW6va3dtVmQ=" alt="person" width={'100%'}/>
              </div>
              <div className="col-3">
                <img src="https://media.istockphoto.com/id/1199544786/photo/closeup-profile-view-of-happy-bearded-persian-businessman-looking-at-camera.jpg?s=612x612&w=0&k=20&c=tQUHfo7e-f7vT4mUb24UPf24LQJ4uXm-WW612ktNjsU=" alt="person" width={'100%'}/>
              </div>
              <div className="col-3">
                <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRuhbcBuQPHJj03msax_SffgituM0Zc855yGA&s" alt="person" width={'100%'}/>
              </div>
              <div className="col-3">
                <img src="https://media.istockphoto.com/id/1196756675/photo/closeup-profile-view-of-happy-japanese-businessman-looking-at-camera.jpg?s=612x612&w=0&k=20&c=CKGv1ipVQ5MPplpd5iAd0SNh8hiGI_DQHbvp94e1wQM=" alt="person" width={'100%'}/>
              </div>
              <div className="col-3">
                <img src="https://images.unsplash.com/photo-1525134479668-1bee5c7c6845?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8cmFuZG9tJTIwcGVvcGxlfGVufDB8fDB8fHww&fm=jpg&q=60&w=3000" alt="person" width={'100%'}/>
              </div>
              <div className="col-3">
                <img src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8cmFuZG9tJTIwcGVvcGxlfGVufDB8fDB8fHww&fm=jpg&q=60&w=3000" alt="person" width={'100%'}/>
              </div>
              <div className="col-3">
                <img src="https://plus.unsplash.com/premium_photo-1689551670902-19b441a6afde?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8cmFuZG9tJTIwcGVvcGxlfGVufDB8fDB8fHww&fm=jpg&q=60&w=3000" alt="person" width={'100%'}/>
              </div>
              <div className="col-3">
                <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fHBlb3BsZXxlbnwwfHwwfHx8MA%3D%3D&fm=jpg&q=60&w=3000" alt="person" width={'100%'}/>
              </div>
              <div className="col-3">
                <img src="https://plus.unsplash.com/premium_photo-1690407617542-2f210cf20d7e?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8cGVyc29ufGVufDB8fDB8fHww&fm=jpg&q=60&w=3000" alt="person" width={'100%'}/>
              </div>
            </div>
          </div>
        </div>
      </section>

    </div>
  )
}

export default LandingPage