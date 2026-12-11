async function github()
{

    try
    {
        const response = await fetch('https://api.github.com/users');
        if(!response.ok)
        {
            throw new Error("data insufficient");
        }


        const data = await response.json();

        const parent = document.getElementById("first");

        for(let user of data)
        {
            const ele = document.createElement('div');
            ele.classList.add('user');

            const image = document.createElement('img');
            image.src = user.avatar_url;

            const user_name  = document.createElement('h2');
            user_name.textContent = user.login;

            const anchor = document.createElement('a');
            anchor.href = user.html_url;
            anchor.textContent = "View Profile";

            ele.append(image, user_name, anchor);
            parent.append(ele);
        }
    }
    catch(error)
    {
        console.log("Error");
    }
}

github();
    
