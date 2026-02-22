using { sap.common as common } from '@sap/cds/common';

@path: '/scheduler'  // <--- Esto obliga a que la URL sea siempre /scheduler
@impl: './scheduler-service.js'
service SchedulerService {

@requires: 'JobSchedulerRol'
action triggerBackgroundProcess(taskName: String) returns String;
}