sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"ns/incidentscw29/test/integration/pages/IncidentsList",
	"ns/incidentscw29/test/integration/pages/IncidentsObjectPage"
], function (JourneyRunner, IncidentsList, IncidentsObjectPage) {
    'use strict';

    var runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('ns/incidentscw29') + '/test/flpSandbox.html#nsincidentscw29-tile',
        pages: {
			onTheIncidentsList: IncidentsList,
			onTheIncidentsObjectPage: IncidentsObjectPage
        },
        async: true
    });

    return runner;
});

