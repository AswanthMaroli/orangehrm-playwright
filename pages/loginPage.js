export const LoginPage = class LoginPage{


    constructor(page){

        this.page = page ;

        this.login_Menu = page.getByRole('link', { name: 'Login' })
        this.email_Field = page.getByPlaceholder('Your Email')
        this.password_Field = page.getByPlaceholder('Your Password')
        this.login_Button = page.getByRole('button', { name: 'Login' })



    }

    async inputEmail(email){

        await this.email_Field.click();
        await this.email_Field.fill(email);

    }

    async inputPassword(password){

        await this.password_Field.click();
        await this.password_Field.fill(password);

    }

    async clickLoginButton(){

        await this.login_Button.click();
    
    }

    async clickLoginMenu(){

        await this.login_Menu.click();
    
    }

    async gotoTheURL(){

        await this.page.goto('https://test.eventzet.com');
    }

   

}