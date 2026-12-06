# Initial administrator setup — Website Owner first

The first administrator account must belong to the Website Owner.

1. Configure PostgreSQL and the environment variables as described in README.md.
2. Start the application and open `/admin`.
3. Use Payload's initial-user setup to create the first account with the Website Owner's email address.
4. Set the account role to `super_admin` and designation to `website_owner`.
5. Sign in and open the Administrators collection.
6. Create the Parish Priest's separate account, assign `super_admin`, and designate `parish_priest`.
7. Create individual Events Editor and Gallery Editor accounts for approved staff.

Both Super Admins have full administrative access. They must never share credentials. The database enforces one account for each Super Admin designation.

Do not put account passwords, database passwords, API keys, or other secrets in this file or in source control.
