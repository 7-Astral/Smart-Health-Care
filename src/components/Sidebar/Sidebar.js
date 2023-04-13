import React from 'react'
import { Sidenav, Nav, Toggle } from 'rsuite';
import DashboardIcon from '@rsuite/icons/legacy/Dashboard';
import GroupIcon from '@rsuite/icons/legacy/Group';
import MagicIcon from '@rsuite/icons/legacy/Magic';
import GearCircleIcon from '@rsuite/icons/legacy/GearCircle';
import { Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { userSignOut } from '../../store/auth/auth.actions';

function Sidebar({file,name}) {
    const [expanded, setExpanded] = React.useState(true);
    const [activeKey, setActiveKey] = React.useState('1');
    const dispatch=useDispatch();

    const signOut=()=>{
        localStorage.removeItem('doctor');
        localStorage.removeItem('user');
        dispatch(userSignOut());
    }
    return (
        <>
            <div style={{marginLeft: "30px" }}>

                <hr />
                <Sidenav expanded={true} defaultOpenKeys={['3', '4']}>
                    <Sidenav.Body>
                        <Nav activeKey={activeKey} onSelect={setActiveKey}>
                                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                                    <img src={file} alt="" style={{ marginTop:"20px",width: 200, height: 200, borderRadius: "50%" }} />
                                    <h2 style={{textAlign:'center'}}>{name}</h2>
                                </div>
                            <Nav.Item eventKey="1" icon={<DashboardIcon />}>
                                <Link to="/doc-dashboard" style={{ textDecoration: "none" }}>Dashboard</Link>
                            </Nav.Item>
                            <Nav.Item eventKey="2" icon={<GroupIcon />}>
                                <Link to="/doc-dashboard/d1" style={{ textDecoration: "none" }}>Appoinment</Link>
                            </Nav.Item>
                            <Nav.Item eventKey="3" icon={<MagicIcon />}>
                                <Link to="/doc-dashboard/d2" style={{ textDecoration: "none" }}>  My Patient  </Link>
                            </Nav.Item>
                            <Nav.Item eventKey="4" icon={<GroupIcon />}>
                                <Link to="/doc-dashboard/d4" style={{ textDecoration: "none" }}>Schedule Timing </Link>
                            </Nav.Item>
                            <Nav.Item eventKey="5" icon={<GroupIcon />}>
                                <Link to="/doc-dashboard/d3" style={{ textDecoration: "none" }}>Reviews</Link>
                            </Nav.Item>
                            <Nav.Item eventKey="6" icon={<GroupIcon />}>
                                <Link to="/doc-dashboard/d5" style={{ textDecoration: "none" }}>Profile Settings</Link>
                            </Nav.Item>
                            <Nav.Item eventKey="7" icon={<GroupIcon />} onClick={()=>signOut()}>
                                <Link> LogOut</Link>
                            </Nav.Item>
                        </Nav>
                    </Sidenav.Body>
                </Sidenav>

            </div>
        </>
    )
}

export default Sidebar