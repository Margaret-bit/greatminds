import styled from "styled-components";
 export const Dashboard_container = styled.div `
  width: 100%;
  height: 100vh;
  display:flex;
  justify-content:center;
  background: #ffff;
  
  `;
  export const Dashboard_container_wrapper = styled.div `
  width: 90%;
  height: 100%;
  background: #fff;
  `;
export const Hader_holder = styled.header `
 width: 100%;
  height: 10%;
  box-shadow: rgba(167, 173, 177, 0.3) 0px 1px 2px 0px, rgba(60, 64, 67, 0.15) 0px 2px 6px 2px;
  display: flex;
  Justify-content: space-between;
  align-items: center;
 

`
export const Sidebar_container = styled.div `
    
  width: 10%;
  height: 90%;
  box-shadow: rgba(255, 255, 255, 0.2) 0px 0px 0px 1px inset, rgba(0, 0, 0, 0.9) 0px 0px 0px 1px;  display: flex;
  flex-direction:column;
  Justify-content: space-between;

  .settings{
  font-size: 30px; 
  cursor:pointer;
  
  }

`
export const Profile_holder = styled.div`
  display: flex;
  align-items: center ;
  .drop_dwn_icon ,.profile_icon{
  margin-right:10px;
  font-size: 30px;
  color:#333; 
  cursor:pointer;
 }
  
`