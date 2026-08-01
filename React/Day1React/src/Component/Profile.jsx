const Profile = ({image,name,age}) => {
  return (
    <>
    <img src={image} alt="" srcset="" />
    <p>Name {name}</p>
    <p>Age {age}</p>
    </>
  )
}

export default Profile
