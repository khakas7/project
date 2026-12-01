import { body } from 'express-validator';

export const validate = (formName) => {

    switch (formName) {

        case 'signupform':
            return [

                body('fname')
                    .notEmpty()
                    .withMessage('First name is required'),

                body('lname')
                    .notEmpty()
                    .withMessage('Last name is required'),

                body('phone')
                    .notEmpty()
                    .withMessage('Phone number is required'),

                body('email')
                    .notEmpty()
                    .withMessage('Email is required')
                    .isEmail()
                    .withMessage('Enter a valid email address'),

                body('address')
                    .notEmpty()
                    .withMessage('Address is required')

            ];

        default:
            return [];
    }
};
