service TimeService @(requires: 'authenticated-user') {
    
    @(requires: 'admin')
    function getTime() returns String;

    @(requires: ['admin', 'user'])
    function getDate() returns String;
    
}