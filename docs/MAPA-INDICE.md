# Índice de funciones — generado, no se edita a mano

> `node tools/mapa.js` lo reescribe. `node tools/mapa.js --check` falla si
> no coincide con el código, y eso lo comprueba la suite.
>
> **La mitad que piensa está en [`MAPA-DE-LA-APP.md`](MAPA-DE-LA-APP.md)**:
> las cuentas, lo que tiene que cuadrar con qué, y qué se rompe si cambias
> cada cosa. Esto de aquí es sólo el callejero.

| | funciones |
|---|---|
| `Code_v3_fixed.gs` (servidor) | 366 |
| `Index_v3_fixed.html` (navegador) | 954 |
| **total** | **1320** |

## Sin llamadas desde el código (138)

Ojo: aquí caen también las que se llaman desde un `onclick=` del HTML y
los puntos de entrada de Apps Script. No es una lista de código muerto;
es dónde mirar para encontrarlo.

`doGet` · `getLegacyMaterialId` · `getCurrentStockForItem` · `packMath_` · `checkDuplicateMovement_` · `onOpen` · `onSelectionChange` · `onEdit` · `checkDeploymentReady` · `diagnoseApp_` · `testGemini_` · `scanGmailForDeliveries` · `parseEmailTextAsIncoming_` · `_reportClientError` · `nz` · `_rowModeBarHtml` · `_mountRowMode` · `toggleColEdit` · `finishColEdit` · `resetColEdit` · `_syncCabecera` · `openReportIssueModal` · `_onReportIssuePhotos` · `submitReportIssue` · `_llenarFiltroDeEstado` · `toggleStockDetail` · `exitSelectedStock` · `_toggleMovFiltros` · `_wireTarjetasMov` · `_wireTarjetasStock` · `toggleMovSelectAll` · `printSelectedLabels` · `editSelectedMovement` · `deleteSelectedMovements` · `renderProjectView` · `drawInventoryCharts` · `autoFillExitRows` · `_abrirCamposMas` · `autoExtractName` · `_busyText` · `_origProjDeducido` · `_checkStockSuggest` · `_applyStockSuggest` · `_fueraSobrante` · `_fueraOrigenAuto` · `_fueraAplicar` · `_applyExitMatSuggest` · `submitMultiExit` · `submitMultiEntry` · `switchSettingsTab` · `_tipEnter` · `_tipFollow` · `_personShow` · `_personFollow` · `submitAttachment` · `_initModalShield` · `closeIfOutside` · `closeMoveModalGuarded` · `triggerSimilarCheck` · `applySimilarHint` · `_maybeOfferCfgAdd` · `_deckEnter` · `_deckLeave` · `_deckTogglePin` · `toggleCfgBell` · `_avisarUbicacion` · `exportMovementsCSV` · `exportProjectCSV` · `toggleReservasTira` · `releaseEmptyReservationsConfirm` · `_toggleRdwActions` · `_rdwReassignFromDrawer` · `_vacInfo` · `_vacDestAllChanged` · `_vacAll` · `_vacSubmit` · `submitReassign` · `_rdwMoveFromDrawer` · `_moveTypeBarClick` · `openMediaPreview` · `_mediaPreviewOpenTab` · `_mediaPreviewDownload` · `closeMediaPreview` · `_triggerRackPhotoUpload` · `_handleRackPhotoFileChange` · `_quitarFotoDeEstante` · `openLockModal` · `submitLockMaterial` · `toggleStockPanel` · `openMonitorModal` · `_monToggleCat` · `_monToggleItem` · `monitorSelectAll` · `saveMonitorSettings` · `renderIncoming` · `_incDupEditarLaQueExiste` · `_incDupCrearIgual` · `saveIncomingItem` · `_onIncFileChange` · `deleteIncomingItem` · `openEmailImport` · `_emailImportBack` · `runEmailImport` · `_emailSaveAll` · `_escAbrir` · `_escFoto` · `_labelsAll` · `_labelsPrint` · `_alsoArrivedSave` · `openWeekSchedule` · `_markArrivedFromPopup` · `closeMorningPopup` · `aiExtractFromModal` · `aiExtractFromIncoming` · `openUsersModal` · `toggleUsrSelectAll` · `openUserForm` · `editSelectedUser` · `toggleSelectedUsers` · `deleteSelectedUser` · `saveUser` · `_signOut` · `_vigilarVentanasQueSeAbren` · `_progHide` · `toggleDarkMode` · `_showSplashReload` · `_debounce` · `_filtrarAlEscribir` · `_safeOn` · `_quienSaltar` · `_quienGuardar` · `openLegal` · `togglePresence` · `_confirmOk` · `_confirmCancel` · `_promptOk` · `saveEditMov` · `_pulseSchedule`

## Servidor — `Code_v3_fixed.gs`

| función | línea | líneas | llama a | la llaman |
|---|---:|---:|---|---|
| `_clearRefreshPending_` | 4870 | 4 | — | `refreshDerivedSheetsSafely_` `refreshOrDefer_` |
| `_findMostRecentBackup_` | 8695 | 11 | `backupFolderName_` `getOrCreateFolder_` | `getBackupStatus` |
| `_findWebAppDeploymentId_` | 15017 | 10 | `_scriptApiRequest_` | `selfActivateWebApp_` |
| `_scriptApiRequest_` | 15030 | 19 | — | `_findWebAppDeploymentId_` `selfActivateWebApp_` |
| `_soltarCandadoPorReasignacion_` | 6892 | 16 | `auditLog_` | `reassignMaterial` |
| `acceptedDocFolderIds_` | 1849 | 9 | `acceptedDocFolderNames_` | `isFileWithinAppFolder_` |
| `acceptedDocFolderNames_` | 1821 | 15 | `docsFolderName_` | `acceptedDocFolderIds_` `isFileWithinAppFolder_` |
| `addIncoming` | 18384 | 69 | `cleanDisplay_` `ensureIncomingSheet_` `getUserRole` `incomingDateCell_` `incomingDateMode_` `incomingStatus_` `requireQuota_` `textSafeRow_` `uploadIncomingDoc_` `withStockLock_` | `_eiSave` `processMovementInner_` `saveIncomingItem` |
| `addMovementsBatch_` | 5124 | 916 | `adjustDirection_` `anotarRotulo_` `applyMovementToSnapshot_` `auditLog_` `autorDeLaFila_` `buildStockSnapshot_` `canSeeCosts_` `checkDuplicateInValues_` `checkNotifications_` `cleanDisplay_` `cuentaComoAjuste_` `dedupeMovementIds_` `enforceMaterialLock_` `ensureArchiveWidth_` `getActiveLocksMap_` `getMaterialId` `loadConfig` `locsParaPantalla_` `logError_` `mapaDeUbicaciones_` `movementValues_` `moverReservasDeTraslados_` `newRequestId_` `normalizeString` `parseArchiveRow` `refreshDerivedSheets_` `reservedQtyFromRacks_` `richTextForDocLinks_` `round2_` `round6_` `saveAvgCostUpdates_` `sendBatchNotifyEmail_` `shortStockTag_` `statusForMoveType_` `sugerirUbicacion_` `textSafeRow_` `ubicacionDeLlegada_` `uniqueMovId_` `uploadDocGroups_` `uploadFiles_` `writeMovIdColumn_` | `addMultiEntry` `addMultiExit` `commitImport` `moveLocationContents` `processMovementInner_` `reassignMaterial` |
| `addMultiEntry` | 6383 | 99 | `addMovementsBatch_` `requireAuth_` `sendPmGroupedEmails_` | `processMovementInner_` `submitMultiEntry` |
| `addMultiExit` | 6912 | 61 | `addMovementsBatch_` `requireAuth_` | `processMovementInner_` `submitMultiExit` |
| `addUser` | 16303 | 32 | `auditLog_` `basicNiega_` `ensureUsersSheet_` `invitarUsuario_` `requireAuth_` `textCell_` | `_guardarUsuario_` `adminAction_` `processMovementInner_` |
| `addUser_` | 11401 | 5 | `textCell_` | `adminAction_` |
| `adjustDirection_` | 15958 | 5 | — | `addMovementsBatch_` `modifyMovementLocked_` |
| `adminAction_` | 11349 | 11 | `addUser` `addUser_` `backfillMovementIds_` `movementIdStatus_` `removeUser` `removeUser_` `runReconciliation_` `updateMinStock_` `updateTruck_` | `processMovementInner_` |
| `adminNotifyEmail_` | 790 | 7 | `loadConfig` | `checkNotifications_` `modifyMovementLocked_` `notifyAdminOfError_` `requirePerm_` `runBackupNow_` |
| `adoptarUsuarioDeConfig_` | 3016 | 22 | `auditLog_` `ensureUsersSheet_` | `getUserRole` `revisarUsuarios_` |
| `alinearPapelera_` | 7432 | 31 | — | `ensureTrashSheet_` `findTrashedById_` `manageMaterialLocked_` |
| `anchosDelArchivo_` | 1133 | 13 | — | `aplicarFormatoEstandar_` |
| `anotarRotulo_` | 6249 | 6 | `normalizeString` | `addMovementsBatch_` `buildStockSnapshot_` `calculateStock` `refreshDerivedSheets_` |
| `aplicarAEstantes_` | 4112 | 26 | `cuentaComoAjuste_` `findFirstWarehouseLoc` | `applyMovementToSnapshot_` `calculateStock` `getCurrentStockForItem` `refreshDerivedSheets_` |
| `aplicarFormatoEstandar_` | 1167 | 89 | `anchosDelArchivo_` `gruposDeFormato_` `hojaVacia_` `notasPorHoja_` `protegerConAviso_` | `ensureCoreSheets_` `menuCheckInstallation` `menuPrepareMasterTemplate` |
| `applyDataQualityFix` | 19055 | 4 | `applyDataQualityFixLocked_` `requireAuth_` `withStockLock_` | `_dqApply` `processMovementInner_` |
| `applyDataQualityFixLocked_` | 19060 | 53 | `dqFillGapLocked_` `manageMaterialLocked_` `mergeConfigValuesLocked_` `mergeLocationsLocked_` | `applyDataQualityFix` |
| `applyMovementToSnapshot_` | 6280 | 6 | `aplicarAEstantes_` `totalEnEstantes_` | `addMovementsBatch_` `buildStockSnapshot_` |
| `applyReservationsAndFinalize_` | 3971 | 81 | `reservedQtyFromRacks_` `saldarEstantes_` `totalEnEstantes_` | `calculateStock` `getInitialData` `stockAfterParaIds_` |
| `archiveOldMovements` | 7575 | 457 | `auditLog_` `avisarFalloDeArchivo_` `contarConDatos_` `dedupeMovementIds_` `ensureArchiveHistorySheet_` `ensureArchiveWidth_` `escribirHojaCompleta_` `loadConfig` `logError_` `newRequestId_` `padRow_` `writeMovIdColumn_` | `archiveOldMovementsTrigger` `menuArchivarAhora` `menuProbarArchivado` `updateConfig` |
| `archiveOldMovementsTrigger` | 8098 | 15 | `archiveOldMovements` `auditLog_` `requireOwnerContext_` `setVerifiedAuth_` | `ensureArchiveTrigger_` `menuCheckInstallation` |
| `auditLog_` | 13209 | 5 | `textCell_` | `_soltarCandadoPorReasignacion_` `addMovementsBatch_` `addUser` `adoptarUsuarioDeConfig_` `archiveOldMovements` `archiveOldMovementsTrigger` `avisarFalloDeArchivo_` `backfillMovementIds_` `clearErrorLog` `commitImport` `deleteMaterialPack` `deleteMovements` `deleteRackPhoto` `deleteUserRow` `dqFillGapLocked_` `ensureCoreSheets_` `invitarUsuario_` `lockMaterial` `manageMaterialLocked_` `managePmDirectory` `menuNormalizeStatus` `mergeConfigValuesLocked_` `mergeLocationsLocked_` `modifyMovementLocked_` `moveLocationContents` `moverReservasDeTraslados_` `reassignMaterial` `refreshDerivedSheets_` `registrarAccesoDenegado_` `removeUser` `reportIssue` `runBackupNow_` `runDataQualityScan` `saveColumnPrefs` `saveCompanyProfile` `saveDailyReportSettings` `saveLocationLayout` `saveMaterialPack` `saveSetupWizard` `selfActivateWebApp_` `setAiKey` `setBackupEnabled` `setMaterialPrice` `setRolePerms` `setWarehouseRoleLabel` `undoImport` `undoMoveBatch` `unlockMaterial` `unlockMaterials` `updateConfig` `updateMinStockBulk` `updateUser` `uploadRackPhoto` |
| `autorDeLaFila_` | 627 | 3 | — | `addMovementsBatch_` |
| `avisarDeStockImposible_` | 13530 | 23 | `logError_` | `getInitialData` |
| `avisarFalloDeArchivo_` | 8075 | 22 | `auditLog_` `basicApagado_` `loadConfig` | `archiveOldMovements` |
| `avisoDeEnlaceEnTexto_` | 14886 | 5 | — | `mostrarEnlaceDeLaApp_` |
| `backfillMovementIds_` | 13132 | 75 | `auditLog_` `ensureArchiveWidth_` `textCell_` `uniqueMovId_` `withStockLock_` | `adminAction_` |
| `backupEnabled_` | 8405 | 9 | `dailyBackupTrigger` | `getBackupStatus` `setBackupEnabled` |
| `backupFolderName_` | 775 | 1 | `companySettings_` | `_findMostRecentBackup_` `getBackupStatus` `listBackups_` `menuRunBackupNow` `organizeDriveFolders_` `renamedAppFolders_` `runBackupNow_` |
| `basicApagado_` | 246 | 1 | — | `avisarFalloDeArchivo_` `checkNotifications_` `createStartHereSheet_` `ensureArchiveTrigger_` `ensureBackupTrigger_` `ensureCheckinTrigger_` `getActiveLocksMap_` `getSetupState` `getUserRole` `invitarUsuario_` `leerFilasDelFichero_` `modifyMovementLocked_` `notifyAdminOfError_` `onEdit` `onOpen` `onSelectionChange` `requireAuth_` `requireOwnerContext_` `runCheckin_` `runDailyReport_` `saveBasicIdentity` `sendBatchNotifyEmail_` `sendPmGroupedEmails_` `tirarALaPapeleraDeDrive_` |
| `basicIdentidad_` | 286 | 7 | — | `getInitialData` `getUserRole` |
| `basicNiega_` | 325 | 7 | — | `addUser` `deleteRackPhoto` `photosToDocPdf_` `removeUser` `runBackupOnDemand` `scanGmailForDeliveries` `setAiKey` `setBackupEnabled` `setRolePerms` `updateUser` `uploadRackPhoto` |
| `borrarFilasEnTanda_` | 12604 | 106 | `ensureArchiveHistorySheet_` `ensureArchiveWidth_` `ensureTrashSheet_` `escribirHojaCompleta_` `textSafeRow_` | `deleteMovements` `undoImport` `undoMoveBatch` |
| `buildStockFromDerivedSheets_` | 4172 | 54 | `getMaterialId` | `getInitialData` `stockAfterParaIds_` |
| `buildStockSnapshot_` | 6161 | 50 | `anotarRotulo_` `applyMovementToSnapshot_` `getMaterialId` `normalizeString` `saldarEstantes_` `tipoDeMovimiento_` `totalEnEstantes_` | `addMovementsBatch_` `manageMaterialLocked_` `undoMoveBatch` |
| `bumpDataStamp_` | 5001 | 11 | — | `processMovement` |
| `cacheGet_` | 10045 | 10 | — | `getMaterialLocks` `getRackPhotos` |
| `calculateStock` | 3786 | 126 | `anotarRotulo_` `aplicarAEstantes_` `applyReservationsAndFinalize_` `cuentaComoAjuste_` `getMaterialId` `normalizeString` | `getInitialData` |
| `callerCanReadDriveFile_` | 11077 | 27 | — | `importDriveFileIntoFolder_` |
| `candadosDespues_` | 10405 | 3 | `getMaterialLocks` | `unlockMaterial` `unlockMaterials` |
| `canSeeCosts_` | 2702 | 6 | `rolePerms_` | `addMovementsBatch_` `getInitialData` `loadOlderHistory` `manageMaterialLocked_` `modifyMovementLocked_` `setMaterialPrice` |
| `checkDeploymentReady` | 14732 | 8 | `requireOwnerContext_` | — |
| `checkDuplicateInValues_` | 6289 | 29 | `normalizeString` | `addMovementsBatch_` |
| `checkDuplicateMovement_` | 10972 | 50 | `normalizeString` | — |
| `checkNotifications_` | 13830 | 24 | `adminNotifyEmail_` `basicApagado_` `companySettings_` `loadConfig` | `addMovementsBatch_` |
| `chooseImportSheet_` | 11753 | 14 | — | `leerFilasDelFichero_` |
| `classifyErrorSeverity_` | 13479 | 10 | — | `processMovement` |
| `cleanDisplay_` | 3201 | 3 | — | `addIncoming` `addMovementsBatch_` `modifyMovementLocked_` `reassignMaterial` `setMaterialPrice` `updateIncoming` |
| `clearErrorLog` | 13683 | 32 | `auditLog_` `ensureErrorLogSheet_` `requireAuth_` | `_clearErrorLog` `processMovementInner_` |
| `columnPrefs_` | 16809 | 10 | — | `getInitialData` |
| `commitImport` | 12258 | 168 | `addMovementsBatch_` `auditLog_` `leerFilasDelFichero_` `loadConfig` `logError_` `newRequestId_` `requireAuth_` `resumenDeImportacion_` `writeConfigColumn_` `writeConfigColumns_` | `_commitImport` `processMovementInner_` |
| `companySettings_` | 665 | 14 | — | `backupFolderName_` `checkNotifications_` `doGet` `docsFolderName_` `feedbackFolderName_` `getSetupState` `invitarUsuario_` `masterFolderName_` `modifyMovementLocked_` `notifyAdminOfError_` `onOpen` `onSelectionChange` `publicCompany_` `reportIssue` `runCheckin_` `runDailyReport_` `saveCompanyProfile` `saveSetupWizard` `sendBatchNotifyEmail_` `sendPmGroupedEmails_` |
| `contarConDatos_` | 8040 | 8 | — | `archiveOldMovements` |
| `createLegalSheets_` | 14424 | 32 | — | `createStartHereSheet_` |
| `createStartHereSheet_` | 14480 | 155 | `basicApagado_` `createLegalSheets_` `sheetLink_` | `explainDialogPermission_` `menuPrepareMasterTemplate` `onOpen` |
| `cuentaComoAjuste_` | 15991 | 3 | — | `addMovementsBatch_` `aplicarAEstantes_` `calculateStock` `modifyMovementLocked_` `ubicacionDeLlegada_` |
| `dailyBackupTrigger` | 8145 | 5 | `requireOwnerContext_` `runBackupNow_` `setVerifiedAuth_` | `backupEnabled_` `ensureBackupTrigger_` `menuCheckInstallation` `setBackupEnabled` |
| `dailyCheckinTrigger` | 8790 | 21 | `requireOwnerContext_` `runCheckin_` | `ensureCheckinTrigger_` `menuCheckInstallation` |
| `dailyReportHtml_` | 9238 | 69 | `escHtml_` | `runDailyReport_` |
| `dailyReportMovements_` | 9101 | 36 | `parseArchiveRow` | `runDailyReport_` |
| `dailyReportRecipients_` | 8952 | 11 | `dailyReportSettings_` | `getDailyReportSettings` `menuCheckInstallation` `runDailyReport_` `sendDailyReportNow` |
| `dailyReportSettings_` | 8937 | 13 | — | `dailyReportRecipients_` `ensureDailyReportTrigger_` `getDailyReportSettings` `menuCheckInstallation` `runDailyReport_` `sendDailyReportNow` |
| `dailyReportTrigger` | 9081 | 13 | `requireOwnerContext_` `runDailyReport_` `setVerifiedAuth_` | `ensureDailyReportTrigger_` |
| `dataStamp_` | 5013 | 5 | — | `getInitialData` `pulse` |
| `dedupeMovementIds_` | 13059 | 23 | `uniqueMovId_` | `addMovementsBatch_` `archiveOldMovements` |
| `deleteIncoming` | 18517 | 20 | `getUserRole` `requireQuota_` `withStockLock_` | `_doDeleteIncomingItem` `processMovementInner_` |
| `deleteMaterialPack` | 7313 | 26 | `auditLog_` `requireAuth_` `requirePerm_` | `_packsPanelDelete` `processMovementInner_` |
| `deleteMovements` | 12874 | 37 | `auditLog_` `borrarFilasEnTanda_` `refreshDerivedSheets_` `requireAuth_` `requirePerm_` `withStockLock_` | `_tandaPaso` `processMovementInner_` |
| `deleteRackPhoto` | 10892 | 26 | `auditLog_` `basicNiega_` `docLinkFileId_` `requireAuth_` `tirarALaPapeleraDeDrive_` | `_quitarFotoDeEstante` `processMovementInner_` |
| `deleteUserRow` | 16570 | 33 | `auditLog_` `limpiarUsuarioDeConfig_` `requireAuth_` | `deleteUserPermanently` `processMovementInner_` |
| `describeMatIdFixes_` | 13253 | 14 | — | `refreshDerivedSheets_` |
| `detectFolderPrefixes_` | 15249 | 12 | — | `menuCheckInstallation` |
| `diaDelInforme_` | 9060 | 5 | — | `runDailyReport_` |
| `diagnoseApp_` | 19593 | 35 | `getInitialData` `getUserRole` `loadConfig` `requireOwnerContext_` `setVerifiedAuth_` | — |
| `dismissSystemCard` | 13303 | 13 | `requireAuth_` `sysDismissKey_` | `_dismissSysCard` `processMovementInner_` |
| `distanciaEdicion_` | 5101 | 22 | — | `sugerirUbicacion_` |
| `docIdSigueEnUso_` | 10597 | 25 | `docLinkFileId_` | `trashDroppedDocs_` |
| `docLinkFileId_` | 10580 | 10 | — | `deleteRackPhoto` `docIdSigueEnUso_` `forgetRackPhotos_` `trashDroppedDocs_` `uploadRackPhoto` |
| `docsFolderName_` | 774 | 1 | `companySettings_` | `acceptedDocFolderNames_` `menuRevokePublicSharing` `organizeDriveFolders_` `renamedAppFolders_` `saveCompanyProfile` `saveSetupWizard` `uploadDocGroups_` `uploadFiles_` `uploadRackPhoto` |
| `doGet` | 1620 | 53 | `companySettings_` `handleOAuthCallback_` | — |
| `dqDigitsOf_` | 19014 | 3 | — | `runDataQualityScan` |
| `dqEditDistance_` | 19028 | 20 | — | `runDataQualityScan` |
| `dqFillGapLocked_` | 19122 | 62 | `auditLog_` `dqReadRows_` `normalizeString` `refreshOrDefer_` `rewriteArchiveColumn_` | `applyDataQualityFixLocked_` |
| `dqId_` | 18606 | 3 | — | `runDataQualityScan` |
| `dqReadRows_` | 18591 | 12 | — | `dqFillGapLocked_` `runDataQualityScan` |
| `driveThumbnailAtSize_` | 1757 | 17 | — | `getPrivateFileThumbnail` |
| `emailFromIdToken_` | 2286 | 8 | — | `handleOAuthCallback_` |
| `enforceMaterialLock_` | 10313 | 28 | — | `addMovementsBatch_` |
| `ensureArchiveHistorySheet_` | 7538 | 12 | `readWidth_` | `archiveOldMovements` `borrarFilasEnTanda_` `ensureCoreSheets_` `loadOlderHistory` `manageMaterialLocked_` `mergeConfigValuesLocked_` `mergeLocationsLocked_` `refreshDerivedSheets_` `updateConfig` |
| `ensureArchiveTrigger_` | 8116 | 9 | `archiveOldMovementsTrigger` `basicApagado_` | `menuCheckInstallation` `updateConfig` |
| `ensureArchiveWidth_` | 642 | 5 | — | `addMovementsBatch_` `archiveOldMovements` `backfillMovementIds_` `borrarFilasEnTanda_` `ensureTrashSheet_` `manageMaterialLocked_` `writeMovIdColumn_` |
| `ensureBackupTrigger_` | 8740 | 9 | `basicApagado_` `dailyBackupTrigger` | `menuCheckInstallation` `menuRunBackupNow` `saveSetupWizard` `setBackupEnabled` |
| `ensureCheckinTrigger_` | 8778 | 11 | `basicApagado_` `dailyCheckinTrigger` | `menuCheckInstallation` `saveSetupWizard` |
| `ensureCoreSheets_` | 898 | 124 | `aplicarFormatoEstandar_` `auditLog_` `ensureArchiveHistorySheet_` `ensureErrorLogSheet_` `ensureIncomingSheet_` `ensureMaterialLocksSheet_` `ensurePmDirectorySheet_` `ensureRackPhotosSheet_` `ensureUsersSheet_` `ensureWasteSheet_` `fillMissingHeaders_` `renombrarCabeceras_` | `menuCheckInstallation` `saveSetupWizard` |
| `ensureDailyReportTrigger_` | 8972 | 69 | `dailyReportSettings_` `dailyReportTrigger` | `menuCheckInstallation` `saveDailyReportSettings` |
| `ensureErrorLogSheet_` | 13402 | 10 | — | `clearErrorLog` `ensureCoreSheets_` `getErrorLog` `logError_` |
| `ensureIncomingSheet_` | 18210 | 18 | — | `addIncoming` `ensureCoreSheets_` `updateIncoming` |
| `ensureMaterialLocksSheet_` | 10028 | 10 | — | `ensureCoreSheets_` `lockMaterial` `moverReservasDeTraslados_` |
| `ensurePacksSheet_` | 7205 | 10 | — | `saveMaterialPack` |
| `ensurePmDirectorySheet_` | 9907 | 10 | — | `ensureCoreSheets_` `getPmDirectory` `managePmDirectory` |
| `ensureRackPhotosSheet_` | 10786 | 10 | — | `ensureCoreSheets_` `uploadRackPhoto` |
| `ensureTrashSheet_` | 7464 | 23 | `alinearPapelera_` `ensureArchiveWidth_` `padRow_` `readWidth_` | `borrarFilasEnTanda_` `manageMaterialLocked_` |
| `ensureUnderMaster_` | 717 | 11 | `getMasterFolder_` | `getOrCreateFolder_` |
| `ensureUsersSheet_` | 16215 | 11 | — | `addUser` `adoptarUsuarioDeConfig_` `ensureCoreSheets_` `revisarUsuarios_` `saveSetupWizard` |
| `ensureWasteSheet_` | 7173 | 10 | — | `ensureCoreSheets_` `refreshDerivedSheets_` |
| `erroresDeFilaImport_` | 11838 | 14 | — | `leerFilasDelFichero_` |
| `escapeHtmlSrv_` | 2300 | 5 | — | `handleOAuthCallback_` |
| `escHtml_` | 13639 | 4 | — | `dailyReportHtml_` `invitarUsuario_` `notifyAdminOfError_` `pintarEnlaceEnVentana_` `runCheckin_` |
| `escribirHojaCompleta_` | 8059 | 10 | `textSafeRow_` | `archiveOldMovements` `borrarFilasEnTanda_` |
| `esDeLaImportacion_` | 12745 | 7 | — | `undoImport` |
| `excelToSheets_` | 11683 | 65 | — | `leerFilasDelFichero_` |
| `explainDialogPermission_` | 14692 | 27 | `createStartHereSheet_` | `showSetupWizardDialog` |
| `extractDocumentInfo` | 19947 | 80 | `geminiErrorText_` `geminiFetch_` `getUserRole` | `aiExtractFromIncoming` `aiExtractFromModal` |
| `fechaUS_` | 9069 | 4 | — | `runDailyReport_` |
| `feedbackFolderName_` | 776 | 1 | `companySettings_` | `organizeDriveFolders_` `renamedAppFolders_` `reportIssue` |
| `fillMissingHeaders_` | 1271 | 21 | — | `ensureCoreSheets_` |
| `findFirstWarehouseLoc` | 4053 | 9 | — | `aplicarAEstantes_` |
| `findMovementById_` | 7491 | 25 | `padRow_` `readWidth_` | `manageMaterialLocked_` |
| `findTrashedById_` | 7519 | 18 | `alinearPapelera_` | `manageMaterialLocked_` |
| `folderPrefixFor_` | 779 | 7 | — | `saveSetupWizard` |
| `forgetRackPhotos_` | 17068 | 22 | `docLinkFileId_` `tirarALaPapeleraDeDrive_` | `saveLocationLayout` |
| `geminiErrorText_` | 2001 | 28 | — | `extractDocumentInfo` `setAiKey` |
| `geminiFetch_` | 2172 | 18 | `geminiModels_` `geminiUrl_` | `extractDocumentInfo` `parseEmailsBatch_` `parseIncomingEmail` `setAiKey` |
| `geminiModel_` | 1962 | 4 | — | `geminiModels_` `getAiStatus` `testGemini_` |
| `geminiModels_` | 1970 | 14 | `geminiModel_` | `geminiFetch_` `parseEmailTextAsIncoming_` |
| `geminiUrl_` | 1985 | 3 | — | `geminiFetch_` `testGemini_` |
| `getActiveLocksMap_` | 10091 | 43 | `basicApagado_` `normalizeString` | `addMovementsBatch_` `getCurrentStockForItem` `getInitialData` `reassignMaterial` `stockAfterParaIds_` `undoMoveBatch` |
| `getAiStatus` | 2040 | 9 | `geminiModel_` `requireAuth_` | `_loadAiStatus` `processMovementInner_` |
| `getBackupStatus` | 8583 | 81 | `_findMostRecentBackup_` `backupEnabled_` `backupFolderName_` `listBackups_` `requireAuth_` | `_loadBackupStatus` `processMovementInner_` |
| `getCurrentStockForItem` | 7120 | 52 | `aplicarAEstantes_` `getActiveLocksMap_` `getMaterialId` `movementValues_` `normalizeString` `reservedQtyFromRacks_` `saldarEstantes_` `tipoDeMovimiento_` `totalEnEstantes_` | — |
| `getDailyReportSettings` | 9309 | 6 | `dailyReportRecipients_` `dailyReportSettings_` `requireAuth_` | `_loadDailyReport` `processMovementInner_` `saveDailyReportSettings` |
| `getErrorLog` | 13716 | 21 | `ensureErrorLogSheet_` `pruneErrorLog_` `requireAuth_` | `_loadSettings` `_refrescarErrorLog` `processMovementInner_` |
| `getIncoming` | 18259 | 67 | `getUserRole` `incomingCellDate_` `incomingDateMode_` `requireQuota_` `safeStr_` | `getInitialData` |
| `getInitialData` | 3338 | 379 | `applyReservationsAndFinalize_` `avisarDeStockImposible_` `basicIdentidad_` `buildStockFromDerivedSheets_` `calculateStock` `canSeeCosts_` `columnPrefs_` `dataStamp_` `getActiveLocksMap_` `getIncoming` `getMaterialLocks` `getMonitoredMaterials` `getRackPhotos` `getSystemActivity_` `getUserRole` `getUsers` `heartbeat` `loadConfig` `logError_` `newRequestId_` `oauthCfg_` `parseArchiveRow` `parsedHistoryMovements_` `publicCompany_` `readPacks_` `redirectUri_` `refreshDerivedSheetsSafely_` `refreshPending_` `requireQuota_` `rolePerms_` `setVerifiedAuth_` `totalesDelTablero_` `userDirectory_` `warehouseRoleLabel_` | `diagnoseApp_` `loadDataFromGoogle` |
| `getLegacyMaterialId` | 3333 | 3 | `normalizeString` | — |
| `getMasterFolder_` | 706 | 8 | `masterFolderName_` | `ensureUnderMaster_` `organizeDriveFolders_` |
| `getMaterialId` | 3329 | 3 | `normalizeString` | `addMovementsBatch_` `buildStockFromDerivedSheets_` `buildStockSnapshot_` `calculateStock` `getCurrentStockForItem` `getOutstandingBySite` `loadConfig` `lockMaterial` `manageMaterialLocked_` `modifyMovementLocked_` `moverDependencias_` `processMovementInner_` `reassignMaterial` `refreshDerivedSheets_` `runDataQualityScan` `saveAvgCostUpdates_` `setMaterialPrice` `undoMoveBatch` |
| `getMaterialLocks` | 10056 | 4 | `cacheGet_` `getMaterialLocksUncached_` `requireAuth_` | `candadosDespues_` `getInitialData` |
| `getMaterialLocksUncached_` | 10061 | 27 | `normalizeString` | `getMaterialLocks` |
| `getMaterialPacks` | 7266 | 4 | `readPacks_` `requireAuth_` | `processMovementInner_` |
| `getMonitoredMaterials` | 19927 | 12 | `getUserRole` `requireQuota_` | `getInitialData` |
| `getOrCreateFolder_` | 11309 | 38 | `ensureUnderMaster_` | `_findMostRecentBackup_` `listBackups_` `reportIssue` `runBackupNow_` `saveCompanyProfile` `saveSetupWizard` `uploadDocGroups_` `uploadFiles_` `uploadRackPhoto` |
| `getOutstandingBySite` | 7044 | 75 | `getMaterialId` `getUserRole` `movementValues_` `normalizeString` `requireAuth_` `requireQuota_` `setVerifiedAuth_` `tipoDeMovimiento_` | `_fueraPedir` |
| `getPmDirectory` | 9918 | 13 | `ensurePmDirectorySheet_` `requireAuth_` | `_initMultiMatSection` `_loadSettings` `_renderPmDirectoryTab` `processMovementInner_` `sendPmGroupedEmails_` |
| `getPrivateFileData` | 1695 | 17 | `resolveOwnFile_` | `_privPump` |
| `getPrivateFileThumbnail` | 1737 | 14 | `driveThumbnailAtSize_` `resolveOwnFile_` | `_privPump` |
| `getRackPhotos` | 10798 | 4 | `cacheGet_` `getRackPhotosUncached_` `requireAuth_` | `getInitialData` |
| `getRackPhotosUncached_` | 10803 | 20 | — | `getRackPhotos` |
| `getSettings` | 16608 | 29 | `loadConfig` `publicCompany_` `requireAuth_` | `_loadSettings` `processMovementInner_` |
| `getSetupState` | 841 | 29 | `basicApagado_` `companySettings_` `requireQuota_` | `_offerSetupIfUnconfigured` `loadDataFromGoogle` |
| `getSpaceUsage` | 8463 | 32 | `requireAuth_` `spaceEstimate_` | `_loadSpaceUsage` `processMovementInner_` |
| `getSystemActivity_` | 13328 | 69 | `sysDismissedSet_` | `getInitialData` |
| `getUserRole` | 2820 | 132 | `adoptarUsuarioDeConfig_` `basicApagado_` `basicIdentidad_` `verifySessionToken_` | `addIncoming` `deleteIncoming` `diagnoseApp_` `extractDocumentInfo` `getIncoming` `getInitialData` `getMonitoredMaterials` `getOutstandingBySite` `heartbeat` `processMovement` `pulse` `reportIssue` `resolveOwnFile_` `saveBasicIdentity` `updateIncoming` |
| `getUsers` | 16278 | 24 | `requireAuth_` | `_loadUsersTable` `getInitialData` `processMovementInner_` |
| `gruposDeFormato_` | 1081 | 17 | — | `aplicarFormatoEstandar_` |
| `handleOAuthCallback_` | 2306 | 36 | `emailFromIdToken_` `escapeHtmlSrv_` `oauthCfg_` `redirectUri_` | `doGet` |
| `hash32_` | 12195 | 7 | — | `resumenDeImportacion_` |
| `heartbeat` | 16120 | 34 | `getUserRole` `throttle_` | `_pulseOnce` `getInitialData` `pulse` `toggleAccountMenu` |
| `historyValues_` | 6103 | 7 | — | `movementValues_` `parsedHistoryMovements_` `refreshDerivedSheets_` |
| `hojaVacia_` | 1149 | 3 | — | `aplicarFormatoEstandar_` |
| `idDeDespliegue_` | 2258 | 4 | — | `menuCheckInstallation` `selfActivateWebApp_` |
| `importacionConHuella_` | 12519 | 15 | `importacionesRecientes_` | `parseImportFile` |
| `importacionesRecientes_` | 12476 | 36 | — | `importacionConHuella_` `listImports` |
| `importDriveFileIntoFolder_` | 11035 | 34 | `callerCanReadDriveFile_` `logError_` `newRequestId_` `requireAuth_` | `uploadDocGroups_` |
| `incomingCellDate_` | 18329 | 4 | — | `getIncoming` |
| `incomingDateCell_` | 18336 | 3 | — | `addIncoming` `updateIncoming` |
| `incomingDateMode_` | 18205 | 4 | — | `addIncoming` `getIncoming` `parseIncomingEmail` `updateIncoming` |
| `incomingStatus_` | 18347 | 7 | — | `addIncoming` `updateIncoming` |
| `informeDeArchivado_` | 15316 | 80 | — | `menuArchivarAhora` `menuProbarArchivado` |
| `invitarUsuario_` | 16354 | 57 | `auditLog_` `basicApagado_` `companySettings_` `escHtml_` `logError_` `savedWebAppUrl_` | `addUser` |
| `isFileWithinAppFolder_` | 1869 | 14 | `acceptedDocFolderIds_` `acceptedDocFolderNames_` | `resolveOwnFile_` `tirarALaPapeleraDeDrive_` |
| `isGmailScanEnabled` | 2198 | 4 | — | `scanGmailForDeliveries` |
| `leerFilasDelFichero_` | 11859 | 202 | `basicApagado_` `chooseImportSheet_` `erroresDeFilaImport_` `excelToSheets_` `numeroDeFichero_` | `commitImport` `parseImportFile` |
| `limpiarUsuarioDeConfig_` | 11442 | 15 | — | `deleteUserRow` `removeUser_` |
| `listBackups_` | 8680 | 14 | `backupFolderName_` `getOrCreateFolder_` | `getBackupStatus` |
| `listImports` | 12535 | 4 | `importacionesRecientes_` `requireAuth_` | `_loadImportHistory` `processMovementInner_` |
| `listMaterials` | 17489 | 16 | `requireAuth_` | `_loadMatList` `_loadSettings` `processMovementInner_` |
| `loadConfig` | 3040 | 71 | `getMaterialId` `requireAuth_` | `addMovementsBatch_` `adminNotifyEmail_` `archiveOldMovements` `avisarFalloDeArchivo_` `checkNotifications_` `commitImport` `diagnoseApp_` `getInitialData` `getSettings` `loQueCrearia_` `modifyMovementLocked_` `parseIncomingEmail` `reassignMaterial` `reportIssue` `runBackupNow_` `runCheckin_` `setMaterialPrice` |
| `loadOlderHistory` | 9384 | 39 | `canSeeCosts_` `ensureArchiveHistorySheet_` `parseArchiveRow` `requireAuth_` | `_loadOlderHistoryClicked` `_spotMovementRows` `processMovementInner_` |
| `locationBlockReason_` | 17057 | 8 | — | `saveLocationLayout` |
| `locationUsage_` | 17016 | 37 | — | `saveLocationLayout` |
| `lockMaterial` | 10344 | 43 | `auditLog_` `ensureMaterialLocksSheet_` `getMaterialId` `normalizeString` `requireAuth_` `textCell_` | `processMovementInner_` `submitLockMaterial` |
| `locsParaPantalla_` | 6259 | 10 | — | `addMovementsBatch_` |
| `logClientError` | 13741 | 8 | `logError_` `newRequestId_` `requireAuth_` | `_reportClientError` `processMovementInner_` |
| `logError_` | 13554 | 20 | `ensureErrorLogSheet_` `notifyAdminOfError_` `sanitizeErrorContext_` `textCell_` | `addMovementsBatch_` `archiveOldMovements` `avisarDeStockImposible_` `commitImport` `getInitialData` `importDriveFileIntoFolder_` `invitarUsuario_` `logClientError` `processMovement` `reassignMaterial` `resolveOwnFile_` `runBackupNow_` `tirarALaPapeleraDeDrive_` `undoMoveBatch` `writeConfigColumns_` |
| `loQueCrearia_` | 12207 | 29 | `loadConfig` `normalizeString` | `parseImportFile` |
| `makeSessionToken_` | 2264 | 6 | `serverSecret_` | `pollLogin` |
| `manageMaterial` | 17730 | 12 | `manageMaterialLocked_` `requireAuth_` `requirePerm_` `withStockLock_` | `_doDeleteMovementRow` `_emptyTrash` `_emptyTrashSeguir` `_loadMoves` `_loadTrash` `_matCall` `_restoreMovement` `manageMaterialLocked_` `processMovementInner_` |
| `manageMaterialLocked_` | 17743 | 439 | `alinearPapelera_` `auditLog_` `buildStockSnapshot_` `canSeeCosts_` `ensureArchiveHistorySheet_` `ensureArchiveWidth_` `ensureTrashSheet_` `findMovementById_` `findTrashedById_` `getMaterialId` `manageMaterial` `moverDependencias_` `normalizeString` `padRow_` `parseArchiveRow` `refreshOrDefer_` `requireAuth_` `rewriteArchiveColumn_` `stockAfterParaIds_` `textSafeRow_` | `applyDataQualityFixLocked_` `manageMaterial` |
| `managePmDirectory` | 9933 | 47 | `auditLog_` `ensurePmDirectorySheet_` `requireAuth_` `textCell_` | `_pmDirAdd` `_pmDirDelete` `processMovementInner_` |
| `mapaDeUbicaciones_` | 5062 | 9 | `normalizeString` | `addMovementsBatch_` |
| `masterFolderName_` | 704 | 1 | `companySettings_` | `getMasterFolder_` `renamedAppFolders_` |
| `menuActivateWebApp` | 14900 | 14 | `mostrarEnlaceDeLaApp_` `requireOwnerContext_` `selfActivateWebApp_` `setVerifiedAuth_` | `onOpen` |
| `menuArchivarAhora` | 15415 | 67 | `archiveOldMovements` `informeDeArchivado_` `requireOwnerContext_` `setVerifiedAuth_` | `onOpen` |
| `menuCheckInstallation` | 15483 | 296 | `aplicarFormatoEstandar_` `archiveOldMovementsTrigger` `dailyBackupTrigger` `dailyCheckinTrigger` `dailyReportRecipients_` `dailyReportSettings_` `detectFolderPrefixes_` `ensureArchiveTrigger_` `ensureBackupTrigger_` `ensureCheckinTrigger_` `ensureCoreSheets_` `ensureDailyReportTrigger_` `idDeDespliegue_` `renamedAppFolders_` `revisarConfigFila2_` `revisarUsuarios_` `serverSecret_` | `onOpen` |
| `menuNormalizeStatus` | 16005 | 53 | `auditLog_` `requireOwnerContext_` `setVerifiedAuth_` `statusForMoveType_` `textCell_` | `onOpen` |
| `menuOpenApp` | 16087 | 29 | `mostrarEnlaceDeLaApp_` | `onOpen` |
| `menuOrganizeDrive` | 763 | 10 | `organizeDriveFolders_` | `onOpen` |
| `menuPrepareMasterTemplate` | 15780 | 89 | `aplicarFormatoEstandar_` `createStartHereSheet_` `requireOwnerContext_` | `onOpen` |
| `menuProbarArchivado` | 15277 | 25 | `archiveOldMovements` `informeDeArchivado_` `requireOwnerContext_` `setVerifiedAuth_` | `onOpen` |
| `menuReconcile` | 16059 | 9 | `requireOwnerContext_` `runReconciliation_` `setVerifiedAuth_` | `onOpen` |
| `menuRevokePublicSharing` | 15075 | 57 | `docsFolderName_` `requireOwnerContext_` `setVerifiedAuth_` | `onOpen` |
| `menuRunBackupNow` | 15050 | 13 | `backupFolderName_` `ensureBackupTrigger_` `requireOwnerContext_` `runBackupNow_` `setVerifiedAuth_` | `onOpen` |
| `menuVerifyMasterTemplate` | 15873 | 45 | `requireOwnerContext_` | `onOpen` |
| `mergeConfigValues` | 17113 | 36 | `mergeConfigValuesLocked_` `requireAuth_` `withStockLock_` | `_catBarra` `_cfgPickBarra` `_wireSimilarGroups` `processMovementInner_` |
| `mergeConfigValuesLocked_` | 17150 | 61 | `auditLog_` `ensureArchiveHistorySheet_` `refreshOrDefer_` `rewriteArchiveColumn_` `writeConfigColumn_` | `applyDataQualityFixLocked_` `mergeConfigValues` |
| `mergeLocations` | 16659 | 9 | `mergeLocationsLocked_` `requireAuth_` `withStockLock_` | `_locBarra` `processMovementInner_` |
| `mergeLocationsLocked_` | 16697 | 100 | `auditLog_` `ensureArchiveHistorySheet_` `reapuntarColumna_` `refreshOrDefer_` `rewriteArchiveColumn_` `writeConfigColumns_` | `applyDataQualityFixLocked_` `mergeLocations` |
| `modifyMovement` | 19326 | 9 | `modifyMovementLocked_` `requireAuth_` `requirePerm_` `withStockLock_` | `_propagarALaEntrada` `modifyMovementLocked_` `processMovementInner_` `saveEditMov` |
| `modifyMovementLocked_` | 19336 | 254 | `adjustDirection_` `adminNotifyEmail_` `auditLog_` `basicApagado_` `canSeeCosts_` `cleanDisplay_` `companySettings_` `cuentaComoAjuste_` `getMaterialId` `loadConfig` `modifyMovement` `normalizeString` `padRow_` `parseArchiveRow` `readWidth_` `refreshOrDefer_` `stockAfterParaIds_` `textSafeRow_` | `modifyMovement` |
| `mostrarEnlaceDeLaApp_` | 14892 | 7 | `avisoDeEnlaceEnTexto_` `pintarEnlaceEnVentana_` | `menuActivateWebApp` `menuOpenApp` |
| `moveLocationContents` | 6586 | 110 | `addMovementsBatch_` `auditLog_` `normalizeString` `requireAuth_` | `_vacSubmit` `processMovementInner_` |
| `movementIdStatus_` | 11364 | 22 | — | `adminAction_` |
| `movementValues_` | 6120 | 8 | `historyValues_` | `addMovementsBatch_` `getCurrentStockForItem` `getOutstandingBySite` `undoMoveBatch` |
| `moverDependencias_` | 17604 | 125 | `getMaterialId` `normalizeString` `textSafeRow_` | `manageMaterialLocked_` |
| `moverReservasDeTraslados_` | 10193 | 119 | `auditLog_` `ensureMaterialLocksSheet_` `normalizeString` `textCell_` | `addMovementsBatch_` `undoMoveBatch` |
| `movimientosEditados_` | 12772 | 21 | — | `undoImport` |
| `newMovId_` | 587 | 5 | — | `uniqueMovId_` |
| `newRequestId_` | 13502 | 3 | — | `addMovementsBatch_` `archiveOldMovements` `commitImport` `getInitialData` `importDriveFileIntoFolder_` `logClientError` `processMovement` `reassignMaterial` `resolveOwnFile_` `runBackupNow_` `tirarALaPapeleraDeDrive_` `undoMoveBatch` `writeConfigColumns_` |
| `normalizeString` | 3179 | 16 | — | `addMovementsBatch_` `anotarRotulo_` `buildStockSnapshot_` `calculateStock` `checkDuplicateInValues_` `checkDuplicateMovement_` `dqFillGapLocked_` `getActiveLocksMap_` `getCurrentStockForItem` `getLegacyMaterialId` `getMaterialId` `getMaterialLocksUncached_` `getOutstandingBySite` `loQueCrearia_` `lockMaterial` `manageMaterialLocked_` `mapaDeUbicaciones_` `modifyMovementLocked_` `moveLocationContents` `moverDependencias_` `moverReservasDeTraslados_` `processMovementInner_` `reassignMaterial` `refreshDerivedSheets_` `reservedQtyFromRacks_` `resumenDeImportacion_` `runDataQualityScan` `squashKey_` `sugerirUbicacion_` `undoMoveBatch` |
| `notasPorHoja_` | 1120 | 9 | — | `aplicarFormatoEstandar_` |
| `notifyAdminOfError_` | 13591 | 47 | `adminNotifyEmail_` `basicApagado_` `companySettings_` `escHtml_` | `logError_` |
| `numeroDeFichero_` | 11796 | 12 | — | `leerFilasDelFichero_` |
| `oauthCfg_` | 1913 | 4 | — | `getInitialData` `handleOAuthCallback_` |
| `onEdit` | 14000 | 70 | `basicApagado_` | — |
| `onOpen` | 13864 | 82 | `basicApagado_` `companySettings_` `createStartHereSheet_` `menuActivateWebApp` `menuArchivarAhora` `menuCheckInstallation` `menuNormalizeStatus` `menuOpenApp` `menuOrganizeDrive` `menuPrepareMasterTemplate` `menuProbarArchivado` `menuReconcile` `menuRevokePublicSharing` `menuRunBackupNow` `menuVerifyMasterTemplate` `showSetupWizardDialog` | — |
| `onSelectionChange` | 13959 | 23 | `basicApagado_` `companySettings_` | — |
| `organizeDriveFolders_` | 731 | 31 | `backupFolderName_` `docsFolderName_` `feedbackFolderName_` `getMasterFolder_` | `menuOrganizeDrive` `saveSetupWizard` |
| `packKey_` | 7232 | 3 | — | `readPacks_` |
| `packMath_` | 7343 | 15 | `roundQty_` | — |
| `padRow_` | 631 | 5 | — | `archiveOldMovements` `ensureTrashSheet_` `findMovementById_` `manageMaterialLocked_` `modifyMovementLocked_` |
| `parseArchiveRow` | 3718 | 57 | `tipoDeMovimiento_` | `addMovementsBatch_` `dailyReportMovements_` `getInitialData` `loadOlderHistory` `manageMaterialLocked_` `modifyMovementLocked_` `parsedHistoryMovements_` `refreshDerivedSheets_` |
| `parsedHistoryMovements_` | 6140 | 13 | `historyValues_` `parseArchiveRow` | `getInitialData` |
| `parseEmailsBatch_` | 19724 | 90 | `geminiFetch_` | `scanGmailForDeliveries` |
| `parseEmailTextAsIncoming_` | 19818 | 104 | `geminiModels_` | — |
| `parseImportFile` | 12062 | 71 | `importacionConHuella_` `leerFilasDelFichero_` `loQueCrearia_` `requireAuth_` `resumenDeImportacion_` | `_parseImportSheet` `processMovementInner_` |
| `parseIncomingEmail` | 19198 | 108 | `geminiFetch_` `incomingDateMode_` `loadConfig` `requireAuth_` `requireQuota_` | `processMovementInner_` `runEmailImport` |
| `photosToDocPdf_` | 11181 | 111 | `basicNiega_` | `uploadDocGroups_` |
| `pintarEnlaceEnVentana_` | 14835 | 48 | `escHtml_` | `mostrarEnlaceDeLaApp_` |
| `pollLogin` | 2442 | 11 | `makeSessionToken_` `requireQuota_` | `_startGoogleLogin` |
| `processMovement` | 4228 | 34 | `bumpDataStamp_` `classifyErrorSeverity_` `getUserRole` `logError_` `newRequestId_` `processMovementInner_` `requireQuota_` `setVerifiedAuth_` | `_acWrite` `_aiRemoveKey` `_aiSaveKey` `_backupNow` `_catBarra` `_cfgAddValue` `_cfgCall` `_cfgPickBarra` `_cierreDeTanda` `_clearErrorLog` `_commitImport` `_dismissSysCard` `_doDeleteIncomingItem` `_doDeleteMovementRow` `_doUnlockMany` `_eiSave` `_guardarPrecio` `_guardarUsuario_` `_handleRackPhotoFileChange` `_initMultiMatSection` `_loadAiStatus` `_loadBackupStatus` `_loadDailyReport` `_loadImportHistory` `_loadMatList` `_loadMovIdStatus` `_loadMoves` `_loadOlderHistoryClicked` `_loadSettings` `_loadSpaceUsage` `_loadTrash` `_loadUsersTable` `_locBarra` `_locMarkDirty` `_packSave` `_packsPanelAdd` `_packsPanelDelete` `_packsPanelEdit` `_parseImportSheet` `_pmDirAdd` `_pmDirDelete` `_propagarALaEntrada` `_quitarFotoDeEstante` `_rebuildStockNow` `_refrescarErrorLog` `_renderPmDirectoryTab` `_reportClientError` `_runDataCheck` `_saveArchiveCutoff` `_saveCompanyProfile` `_saveDailyReport` `_savePermSwitch` `_saveWarehouseRoleLabel` `_sendDailyReportNow` `_spotMovementRows` `_submitAttachmentYa` `_tandaPaso` `_toggleBackup` `_undoImport` `_wireSimilarGroups` `deleteUserPermanently` `finishColEdit` `resetColEdit` `runEmailImport` `saveIncomingItem` `saveMonitorSettings` `submitLockMaterial` `submitMultiEntry` `submitMultiExit` `submitReassign` |
| `processMovementInner_` | 4263 | 266 | `addIncoming` `addMovementsBatch_` `addMultiEntry` `addMultiExit` `addUser` `adminAction_` `applyDataQualityFix` `clearErrorLog` `commitImport` `deleteIncoming` `deleteMaterialPack` `deleteMovements` `deleteRackPhoto` `deleteUserRow` `dismissSystemCard` `getAiStatus` `getBackupStatus` `getDailyReportSettings` `getErrorLog` `getMaterialId` `getMaterialPacks` `getPmDirectory` `getSettings` `getSpaceUsage` `getUsers` `listImports` `listMaterials` `loadOlderHistory` `lockMaterial` `logClientError` `manageMaterial` `managePmDirectory` `mergeConfigValues` `mergeLocations` `modifyMovement` `moveLocationContents` `normalizeString` `parseImportFile` `parseIncomingEmail` `reassignMaterial` `refreshDerivedSheetsSafely_` `removeUser` `requireAuth_` `runBackupOnDemand` `runDataQualityScan` `saveColumnPrefs` `saveCompanyProfile` `saveDailyReportSettings` `saveLocationLayout` `saveMaterialPack` `sendDailyReportNow` `setAiKey` `setBackupEnabled` `setMaterialPrice` `setMonitoredMaterials` `setRolePerms` `setWarehouseRoleLabel` `undoImport` `undoMoveBatch` `unlockMaterial` `unlockMaterials` `updateConfig` `updateDocument_` `updateIncoming` `updateMinStockBulk` `updateUser` `uploadRackPhoto` | `processMovement` |
| `protegerConAviso_` | 1158 | 8 | — | `aplicarFormatoEstandar_` |
| `pruneErrorLog_` | 13656 | 20 | — | `getErrorLog` |
| `pruneOldBackups_` | 8380 | 9 | — | `runBackupNow_` |
| `publicCompany_` | 683 | 4 | `companySettings_` | `getInitialData` `getSettings` `saveCompanyProfile` |
| `pulse` | 16178 | 24 | `dataStamp_` `getUserRole` `heartbeat` | `_pulseOnce` `_pulseSchedule` |
| `readPacks_` | 7236 | 29 | `packKey_` `roundQty_` | `getInitialData` `getMaterialPacks` |
| `readWidth_` | 653 | 3 | — | `ensureArchiveHistorySheet_` `ensureTrashSheet_` `findMovementById_` `modifyMovementLocked_` |
| `reapuntarColumna_` | 16684 | 12 | — | `mergeLocationsLocked_` |
| `reassignMaterial` | 6697 | 189 | `_soltarCandadoPorReasignacion_` `addMovementsBatch_` `auditLog_` `cleanDisplay_` `getActiveLocksMap_` `getMaterialId` `loadConfig` `logError_` `newRequestId_` `normalizeString` `requireAuth_` | `processMovementInner_` `submitReassign` |
| `recordTermsAcceptance_` | 14640 | 12 | — | `saveSetupWizard` |
| `redirectUri_` | 2229 | 5 | `savedWebAppUrl_` | `getInitialData` `handleOAuthCallback_` |
| `refreshDerivedSheets_` | 9427 | 429 | `anotarRotulo_` `aplicarAEstantes_` `auditLog_` `describeMatIdFixes_` `ensureArchiveHistorySheet_` `ensureWasteSheet_` `getMaterialId` `historyValues_` `normalizeString` `parseArchiveRow` `round2_` `textCell_` `textSafeRow_` | `addMovementsBatch_` `deleteMovements` `refreshDerivedSheetsSafely_` `refreshOrDefer_` `runReconciliation_` `saveSetupWizard` `undoImport` `undoMoveBatch` |
| `refreshDerivedSheetsSafely_` | 4892 | 14 | `_clearRefreshPending_` `refreshDerivedSheets_` | `getInitialData` `processMovementInner_` |
| `refreshOrDefer_` | 4791 | 17 | `_clearRefreshPending_` `refreshDerivedSheets_` | `dqFillGapLocked_` `manageMaterialLocked_` `mergeConfigValuesLocked_` `mergeLocationsLocked_` `modifyMovementLocked_` `updateConfig` |
| `refreshPending_` | 4908 | 5 | — | `getInitialData` |
| `registrarAccesoDenegado_` | 2534 | 36 | `auditLog_` `throttle_` | `requireAuth_` |
| `removedLocations_` | 16979 | 15 | — | `saveLocationLayout` |
| `removeStartHereSheet_` | 14653 | 6 | — | `saveSetupWizard` |
| `removeUser` | 16507 | 24 | `auditLog_` `basicNiega_` `requireAuth_` | `adminAction_` `processMovementInner_` `toggleSelectedUsers` |
| `removeUser_` | 11458 | 4 | `limpiarUsuarioDeConfig_` | `adminAction_` |
| `renameCategoryColumn_` | 17305 | 6 | `rewriteArchiveColumn_` | `updateConfig` |
| `renamedAppFolders_` | 1890 | 15 | `backupFolderName_` `docsFolderName_` `feedbackFolderName_` `masterFolderName_` | `menuCheckInstallation` |
| `renameIncomingCategory_` | 17286 | 18 | `textCell_` | `updateConfig` |
| `renombrarCabeceras_` | 1312 | 14 | — | `ensureCoreSheets_` |
| `reportIssue` | 13754 | 71 | `auditLog_` `companySettings_` `feedbackFolderName_` `getOrCreateFolder_` `getUserRole` `loadConfig` `requireQuota_` `savedWebAppUrl_` `setVerifiedAuth_` | `submitReportIssue` |
| `requireAuth_` | 2607 | 48 | `basicApagado_` `registrarAccesoDenegado_` | `addMultiEntry` `addMultiExit` `addUser` `applyDataQualityFix` `clearErrorLog` `commitImport` `deleteMaterialPack` `deleteMovements` `deleteRackPhoto` `deleteUserRow` `dismissSystemCard` `getAiStatus` `getBackupStatus` `getDailyReportSettings` `getErrorLog` `getMaterialLocks` `getMaterialPacks` `getOutstandingBySite` `getPmDirectory` `getRackPhotos` `getSettings` `getSpaceUsage` `getUsers` `importDriveFileIntoFolder_` `listImports` `listMaterials` `loadConfig` `loadOlderHistory` `lockMaterial` `logClientError` `manageMaterial` `manageMaterialLocked_` `managePmDirectory` `mergeConfigValues` `mergeLocations` `modifyMovement` `moveLocationContents` `parseImportFile` `parseIncomingEmail` `processMovementInner_` `reassignMaterial` `removeUser` `runBackupOnDemand` `runDataQualityScan` `saveBasicIdentity` `saveColumnPrefs` `saveCompanyProfile` `saveDailyReportSettings` `saveLocationLayout` `saveMaterialPack` `saveSetupWizard` `scanGmailForDeliveries` `sendDailyReportNow` `setAiKey` `setBackupEnabled` `setMaterialPrice` `setMonitoredMaterials` `setRolePerms` `setWarehouseRoleLabel` `undoImport` `undoMoveBatch` `unlockMaterial` `unlockMaterials` `updateConfig` `updateMinStockBulk` `updateUser` `uploadRackPhoto` |
| `requireOwnerContext_` | 2798 | 21 | `basicApagado_` | `archiveOldMovementsTrigger` `checkDeploymentReady` `dailyBackupTrigger` `dailyCheckinTrigger` `dailyReportTrigger` `diagnoseApp_` `menuActivateWebApp` `menuArchivarAhora` `menuNormalizeStatus` `menuPrepareMasterTemplate` `menuProbarArchivado` `menuReconcile` `menuRevokePublicSharing` `menuRunBackupNow` `menuVerifyMasterTemplate` `saveSetupWizard` `saveWebAppUrl` `showSetupWizardDialog` `testGemini_` |
| `requirePerm_` | 2777 | 13 | `adminNotifyEmail_` `rolePerms_` | `deleteMaterialPack` `deleteMovements` `manageMaterial` `modifyMovement` `saveMaterialPack` `setMaterialPrice` `undoMoveBatch` `updateConfig` |
| `requireQuota_` | 2423 | 16 | `throttle_` | `addIncoming` `deleteIncoming` `getIncoming` `getInitialData` `getMonitoredMaterials` `getOutstandingBySite` `getSetupState` `parseIncomingEmail` `pollLogin` `processMovement` `reportIssue` `resolveOwnFile_` `updateIncoming` |
| `reservedQtyFromRacks_` | 3953 | 11 | `normalizeString` | `addMovementsBatch_` `applyReservationsAndFinalize_` `getCurrentStockForItem` |
| `resolveOwnFile_` | 1781 | 26 | `getUserRole` `isFileWithinAppFolder_` `logError_` `newRequestId_` `requireQuota_` `setVerifiedAuth_` | `getPrivateFileData` `getPrivateFileThumbnail` |
| `resumenDeImportacion_` | 12170 | 19 | `hash32_` `normalizeString` | `commitImport` `parseImportFile` |
| `revisarConfigFila2_` | 3152 | 26 | — | `menuCheckInstallation` |
| `revisarUsuarios_` | 2973 | 38 | `adoptarUsuarioDeConfig_` `ensureUsersSheet_` | `menuCheckInstallation` |
| `rewriteArchiveColumn_` | 17243 | 35 | `textCell_` | `dqFillGapLocked_` `manageMaterialLocked_` `mergeConfigValuesLocked_` `mergeLocationsLocked_` `renameCategoryColumn_` |
| `richTextForDocLinks_` | 10931 | 16 | — | `addMovementsBatch_` `updateDocument_` |
| `rolePerms_` | 2709 | 10 | — | `canSeeCosts_` `getInitialData` `requirePerm_` |
| `round2_` | 3293 | 3 | — | `addMovementsBatch_` `refreshDerivedSheets_` `setMaterialPrice` |
| `round6_` | 3325 | 3 | — | `addMovementsBatch_` |
| `roundQty_` | 7223 | 5 | — | `packMath_` `readPacks_` `saveMaterialPack` |
| `runBackupNow_` | 8153 | 97 | `adminNotifyEmail_` `auditLog_` `backupFolderName_` `getOrCreateFolder_` `loadConfig` `logError_` `newRequestId_` `pruneOldBackups_` `writeConfigSnapshot_` | `dailyBackupTrigger` `menuRunBackupNow` `runBackupOnDemand` |
| `runBackupOnDemand` | 8732 | 7 | `basicNiega_` `requireAuth_` `runBackupNow_` | `_backupNow` `processMovementInner_` |
| `runCheckin_` | 8812 | 92 | `basicApagado_` `companySettings_` `escHtml_` `loadConfig` | `dailyCheckinTrigger` |
| `runDailyReport_` | 9141 | 55 | `basicApagado_` `companySettings_` `dailyReportHtml_` `dailyReportMovements_` `dailyReportRecipients_` `dailyReportSettings_` `diaDelInforme_` `fechaUS_` `userDirectory_` | `dailyReportTrigger` `sendDailyReportNow` |
| `runDataQualityScan` | 18610 | 400 | `auditLog_` `dqDigitsOf_` `dqEditDistance_` `dqId_` `dqReadRows_` `getMaterialId` `normalizeString` `requireAuth_` `squashKey_` `tipoDeMovimiento_` | `_runDataCheck` `processMovementInner_` |
| `runReconciliation_` | 13027 | 4 | `refreshDerivedSheets_` | `adminAction_` `menuReconcile` |
| `safeStr_` | 3283 | 5 | — | `getIncoming` |
| `saldarEstantes_` | 4155 | 9 | — | `applyReservationsAndFinalize_` `buildStockSnapshot_` `getCurrentStockForItem` |
| `sanitizeErrorContext_` | 13491 | 10 | — | `logError_` |
| `saveAvgCostUpdates_` | 11526 | 32 | `getMaterialId` `textCell_` | `addMovementsBatch_` `setMaterialPrice` |
| `saveBasicIdentity` | 300 | 24 | `basicApagado_` `getUserRole` `requireAuth_` `setVerifiedAuth_` | `_quienGuardar` |
| `saveColumnPrefs` | 16820 | 23 | `auditLog_` `requireAuth_` | `finishColEdit` `processMovementInner_` `resetColEdit` |
| `saveCompanyProfile` | 16851 | 40 | `auditLog_` `companySettings_` `docsFolderName_` `getOrCreateFolder_` `publicCompany_` `requireAuth_` `trashFileQuietly_` | `_saveCompanyProfile` `processMovementInner_` |
| `saveDailyReportSettings` | 9317 | 24 | `auditLog_` `ensureDailyReportTrigger_` `getDailyReportSettings` `requireAuth_` | `_saveDailyReport` `processMovementInner_` |
| `savedWebAppUrl_` | 2194 | 3 | — | `invitarUsuario_` `redirectUri_` `reportIssue` |
| `saveLocationLayout` | 16922 | 53 | `auditLog_` `forgetRackPhotos_` `locationBlockReason_` `locationUsage_` `removedLocations_` `requireAuth_` `writeConfigColumns_` | `_locMarkDirty` `processMovementInner_` |
| `saveMaterialPack` | 7274 | 38 | `auditLog_` `ensurePacksSheet_` `requireAuth_` `requirePerm_` `roundQty_` `textSafeRow_` | `_packSave` `_packsPanelAdd` `_packsPanelEdit` `processMovementInner_` |
| `saveSetupWizard` | 1327 | 138 | `auditLog_` `companySettings_` `docsFolderName_` `ensureBackupTrigger_` `ensureCheckinTrigger_` `ensureCoreSheets_` `ensureUsersSheet_` `folderPrefixFor_` `getOrCreateFolder_` `organizeDriveFolders_` `recordTermsAcceptance_` `refreshDerivedSheets_` `removeStartHereSheet_` `requireAuth_` `requireOwnerContext_` `setVerifiedAuth_` `textCell_` `writeConfigColumn_` `writeConfigColumns_` | `wizFinish` |
| `saveWebAppUrl` | 14745 | 23 | `requireOwnerContext_` | `selfActivateWebApp_` |
| `scanGmailForDeliveries` | 19646 | 75 | `basicNiega_` `isGmailScanEnabled` `parseEmailsBatch_` `requireAuth_` | — |
| `selfActivateWebApp_` | 14917 | 96 | `_findWebAppDeploymentId_` `_scriptApiRequest_` `auditLog_` `idDeDespliegue_` `saveWebAppUrl` | `menuActivateWebApp` |
| `sendBatchNotifyEmail_` | 6326 | 50 | `basicApagado_` `companySettings_` | `addMovementsBatch_` |
| `sendDailyReportNow` | 9344 | 11 | `dailyReportRecipients_` `dailyReportSettings_` `requireAuth_` `runDailyReport_` | `_sendDailyReportNow` `processMovementInner_` |
| `sendPmGroupedEmails_` | 9986 | 41 | `basicApagado_` `companySettings_` `displayName` `getPmDirectory` | `addMultiEntry` |
| `serverSecret_` | 2204 | 6 | — | `makeSessionToken_` `menuCheckInstallation` `verifySessionToken_` |
| `setAiKey` | 2050 | 110 | `auditLog_` `basicNiega_` `geminiErrorText_` `geminiFetch_` `requireAuth_` | `_aiRemoveKey` `_aiSaveKey` `processMovementInner_` |
| `setBackupEnabled` | 8707 | 20 | `auditLog_` `backupEnabled_` `basicNiega_` `dailyBackupTrigger` `ensureBackupTrigger_` `requireAuth_` | `_toggleBackup` `processMovementInner_` |
| `setMaterialPrice` | 11602 | 41 | `auditLog_` `canSeeCosts_` `cleanDisplay_` `getMaterialId` `loadConfig` `requireAuth_` `requirePerm_` `round2_` `saveAvgCostUpdates_` | `_guardarPrecio` `processMovementInner_` |
| `setMonitoredMaterials` | 20028 | 12 | `requireAuth_` | `processMovementInner_` `saveMonitorSettings` |
| `setRolePerms` | 2720 | 11 | `auditLog_` `basicNiega_` `requireAuth_` | `_savePermSwitch` `processMovementInner_` |
| `setVerifiedAuth_` | 2495 | 1 | — | `archiveOldMovementsTrigger` `dailyBackupTrigger` `dailyReportTrigger` `diagnoseApp_` `getInitialData` `getOutstandingBySite` `menuActivateWebApp` `menuArchivarAhora` `menuNormalizeStatus` `menuProbarArchivado` `menuReconcile` `menuRevokePublicSharing` `menuRunBackupNow` `processMovement` `reportIssue` `resolveOwnFile_` `saveBasicIdentity` `saveSetupWizard` |
| `setWarehouseRoleLabel` | 2741 | 10 | `auditLog_` `requireAuth_` `warehouseRoleLabel_` | `_saveWarehouseRoleLabel` `processMovementInner_` |
| `sheetLink_` | 14460 | 4 | — | `createStartHereSheet_` |
| `shortStockTag_` | 4740 | 10 | — | `addMovementsBatch_` |
| `showSetupWizardDialog` | 14666 | 21 | `explainDialogPermission_` `requireOwnerContext_` | `onOpen` |
| `spaceEstimate_` | 8512 | 70 | — | `getSpaceUsage` |
| `squashKey_` | 18584 | 3 | `normalizeString` | `runDataQualityScan` |
| `statusForMoveType_` | 15927 | 11 | — | `addMovementsBatch_` `menuNormalizeStatus` |
| `stockAfterParaIds_` | 4831 | 38 | `applyReservationsAndFinalize_` `buildStockFromDerivedSheets_` `getActiveLocksMap_` | `manageMaterialLocked_` `modifyMovementLocked_` |
| `sugerirUbicacion_` | 5090 | 9 | `distanciaEdicion_` `normalizeString` | `addMovementsBatch_` |
| `sysDismissedSet_` | 13287 | 9 | `sysDismissKey_` | `getSystemActivity_` |
| `sysDismissKey_` | 13283 | 3 | — | `dismissSystemCard` `sysDismissedSet_` |
| `testGemini_` | 19630 | 15 | `geminiModel_` `geminiUrl_` `requireOwnerContext_` | — |
| `textCell_` | 3260 | 5 | — | `addUser` `addUser_` `auditLog_` `backfillMovementIds_` `lockMaterial` `logError_` `managePmDirectory` `menuNormalizeStatus` `moverReservasDeTraslados_` `refreshDerivedSheets_` `renameIncomingCategory_` `rewriteArchiveColumn_` `saveAvgCostUpdates_` `saveSetupWizard` `textSafeRow_` `updateConfig` `updateMinStockBulk` `updateMinStock_` `updateTruck_` `updateUser` `uploadRackPhoto` `writeConfigColumns_` `writeMovIdColumn_` |
| `textSafeRow_` | 3276 | 3 | `textCell_` | `addIncoming` `addMovementsBatch_` `borrarFilasEnTanda_` `escribirHojaCompleta_` `manageMaterialLocked_` `modifyMovementLocked_` `moverDependencias_` `refreshDerivedSheets_` `saveMaterialPack` `updateIncoming` `writeConfigSnapshot_` |
| `throttle_` | 2398 | 24 | — | `heartbeat` `registrarAccesoDenegado_` `requireQuota_` |
| `tipoDeMovimiento_` | 7000 | 9 | — | `buildStockSnapshot_` `getCurrentStockForItem` `getOutstandingBySite` `parseArchiveRow` `runDataQualityScan` |
| `tirarALaPapeleraDeDrive_` | 10632 | 30 | `basicApagado_` `isFileWithinAppFolder_` `logError_` `newRequestId_` | `deleteRackPhoto` `forgetRackPhotos_` `trashDroppedDocs_` `uploadRackPhoto` |
| `totalEnEstantes_` | 4143 | 5 | — | `applyMovementToSnapshot_` `applyReservationsAndFinalize_` `buildStockSnapshot_` `getCurrentStockForItem` |
| `totalesDelTablero_` | 9863 | 6 | — | `getInitialData` |
| `trashDroppedDocs_` | 10667 | 27 | `docIdSigueEnUso_` `docLinkFileId_` `tirarALaPapeleraDeDrive_` | `updateDocument_` |
| `trashFileQuietly_` | 16907 | 4 | — | `saveCompanyProfile` |
| `ubicacionDeLlegada_` | 5073 | 7 | `cuentaComoAjuste_` | `addMovementsBatch_` |
| `undoImport` | 12794 | 64 | `auditLog_` `borrarFilasEnTanda_` `esDeLaImportacion_` `movimientosEditados_` `refreshDerivedSheets_` `requireAuth_` `withStockLock_` | `_undoImport` `processMovementInner_` |
| `undoMoveBatch` | 12944 | 82 | `auditLog_` `borrarFilasEnTanda_` `buildStockSnapshot_` `getActiveLocksMap_` `getMaterialId` `logError_` `movementValues_` `moverReservasDeTraslados_` `newRequestId_` `normalizeString` `refreshDerivedSheets_` `requireAuth_` `requirePerm_` `withStockLock_` | `_vacDeshacerAhora` `processMovementInner_` |
| `uniqueMovId_` | 13085 | 8 | `newMovId_` | `addMovementsBatch_` `backfillMovementIds_` `dedupeMovementIds_` |
| `unlockMaterial` | 10409 | 65 | `auditLog_` `candadosDespues_` `requireAuth_` | `_doUnlockMaterial` `processMovementInner_` |
| `unlockMaterials` | 10491 | 43 | `auditLog_` `candadosDespues_` `requireAuth_` | `_doUnlockMany` `processMovementInner_` |
| `updateConfig` | 17342 | 143 | `archiveOldMovements` `auditLog_` `ensureArchiveHistorySheet_` `ensureArchiveTrigger_` `refreshOrDefer_` `renameCategoryColumn_` `renameIncomingCategory_` `requireAuth_` `requirePerm_` `textCell_` `withStockLock_` | `_cfgAddValue` `_cfgCall` `_saveArchiveCutoff` `processMovementInner_` |
| `updateDocument_` | 10696 | 83 | `richTextForDocLinks_` `trashDroppedDocs_` `uploadDocGroups_` `uploadFiles_` | `processMovementInner_` |
| `updateIncoming` | 18465 | 51 | `cleanDisplay_` `ensureIncomingSheet_` `getUserRole` `incomingDateCell_` `incomingDateMode_` `incomingStatus_` `requireQuota_` `textSafeRow_` `uploadIncomingDoc_` `withStockLock_` | `_alsoArrivedSave` `processMovementInner_` `saveIncomingItem` |
| `updateMinStock_` | 11463 | 12 | `textCell_` | `adminAction_` |
| `updateMinStockBulk` | 11481 | 32 | `auditLog_` `requireAuth_` `textCell_` | `processMovementInner_` `saveMonitorSettings` |
| `updateTruck_` | 11387 | 13 | `textCell_` | `adminAction_` |
| `updateUser` | 16443 | 63 | `auditLog_` `basicNiega_` `requireAuth_` `textCell_` | `_guardarUsuario_` `processMovementInner_` `toggleSelectedUsers` |
| `uploadDocGroups_` | 11112 | 66 | `docsFolderName_` `getOrCreateFolder_` `importDriveFileIntoFolder_` `photosToDocPdf_` | `addMovementsBatch_` `updateDocument_` |
| `uploadFiles_` | 10948 | 19 | `docsFolderName_` `getOrCreateFolder_` | `addMovementsBatch_` `updateDocument_` `uploadIncomingDoc_` |
| `uploadIncomingDoc_` | 18455 | 9 | `uploadFiles_` | `addIncoming` `updateIncoming` |
| `uploadRackPhoto` | 10826 | 55 | `auditLog_` `basicNiega_` `docLinkFileId_` `docsFolderName_` `ensureRackPhotosSheet_` `getOrCreateFolder_` `requireAuth_` `textCell_` `tirarALaPapeleraDeDrive_` | `_handleRackPhotoFileChange` `processMovementInner_` |
| `userDirectory_` | 16258 | 19 | — | `getInitialData` `runDailyReport_` |
| `verifySessionToken_` | 2271 | 12 | `serverSecret_` | `getUserRole` |
| `warehouseRoleLabel_` | 2736 | 4 | — | `getInitialData` `setWarehouseRoleLabel` |
| `withStockLock_` | 4656 | 8 | — | `addIncoming` `applyDataQualityFix` `backfillMovementIds_` `deleteIncoming` `deleteMovements` `manageMaterial` `mergeConfigValues` `mergeLocations` `modifyMovement` `undoImport` `undoMoveBatch` `updateConfig` `updateIncoming` |
| `writeConfigColumn_` | 1469 | 3 | `writeConfigColumns_` | `commitImport` `mergeConfigValuesLocked_` `saveSetupWizard` |
| `writeConfigColumns_` | 1519 | 99 | `logError_` `newRequestId_` `textCell_` | `commitImport` `mergeLocationsLocked_` `saveLocationLayout` `saveSetupWizard` `writeConfigColumn_` |
| `writeConfigSnapshot_` | 8317 | 62 | `textSafeRow_` | `runBackupNow_` |
| `writeMovIdColumn_` | 13097 | 12 | `ensureArchiveWidth_` `textCell_` | `addMovementsBatch_` `archiveOldMovements` |

## Navegador — `Index_v3_fixed.html`

| función | línea | líneas | llama a | la llaman |
|---|---:|---:|---|---|
| `_abrirCamposMas` | 13522 | 4 | `_plegarCamposSinUso` | — |
| `_accountSwitcherHtml` | 33863 | 12 | — | `_showAccessDeniedScreen` `_showGoogleSignIn` |
| `_activeTab` | 9810 | 7 | — | `renderAll` `submitReportIssue` |
| `_acWrite` | 14686 | 59 | `_btnBusy` `_btnReset` `_busyDelay` `_humanErr` `_isBusyError` `_marcarAplazable` `_progStep` `_wqPump` `processMovement` `showToast` | `_alsoArrivedSave` `_doUnlockMaterial` `_dqApply` `_emptyTrash` `_emptyTrashSeguir` `_fillMovIds` `_matCall` `_restoreMovement` `_vacDeshacerAhora` `_vacSubmit` `saveEditMov` `toggleSelectedUsers` |
| `_addRejectedFileChip` | 24786 | 13 | `_updateDocPhotoCount` | `_handlePhotoFiles` |
| `_aiRemoveKey` | 19518 | 13 | `_h` `_loadAiStatus` `_showConfirm` `processMovement` `setAiKey` `showToast` | `_drawAiBox` |
| `_aiSaveKey` | 19472 | 36 | `_btnBusy` `_btnDone` `_h` `_loadAiStatus` `processMovement` `setAiKey` `showToast` | `_aiShowForm` |
| `_aiSetupFromEmail` | 19512 | 5 | `closeModal` `openSettingsModal` | `runEmailImport` |
| `_aiShowForm` | 19451 | 20 | `_aiSaveKey` `_loadAiStatus` | `_drawAiBox` |
| `_ajustesAbiertos` | 17539 | 4 | — | `_refrescarAjustesAbiertos` |
| `_alertasDeStock` | 9892 | 51 | — | `_monPintarResumen` `renderStats` |
| `_alsoArrivedCandidates` | 32861 | 17 | `_incMatchesMove` `_incStillPending` | `_offerAlsoArrived` |
| `_alsoArrivedClose` | 32913 | 5 | — | `_alsoArrivedSave` |
| `_alsoArrivedSave` | 32919 | 47 | `_acWrite` `_alsoArrivedClose` `_h` `_progFinLlegadas` `_progStart` `_reloadWhenIdle` `renderAll` `updateIncoming` | — |
| `_anchoDeclarado` | 8155 | 6 | — | `_fijarMinTabla` |
| `_anclaDeCampo` | 25289 | 4 | — | `_avisarUbicacion` `_cfgHintFor` `_maybeOfferCfgAdd` `_quitarAvisoUbic` |
| `_announceSystemActivity` | 34705 | 20 | `_renderSysDeck` `_renderTodoDeck` `_sysRutina` | `loadDataFromGoogle` |
| `_aplicarCandados` | 27022 | 10 | `_rebuildLocksIndex` | `_doUnlockMany` `_doUnlockMaterial` |
| `_aplicarStockDelServidor` | 9516 | 26 | `renderAll` | `_doDeleteMovementRow` `_propagarALaEntrada` `_vacSubmit` `saveEditMov` `submitMultiEntry` `submitMultiExit` `submitReassign` |
| `_applyAiResultToEntryModal` | 33197 | 35 | `checkStock` `updateLocTotal` `updateMatList` `updateNotifyPreview` | `aiExtractFromModal` |
| `_applyAiResultToIncomingModal` | 33262 | 21 | — | `aiExtractFromIncoming` |
| `_applyCfgChangeLocally` | 22711 | 59 | `_renderSettingsTab` `loadDataFromGoogle` `refreshCategoryDropdowns` `refreshDropdowns` | `_cfgCall` |
| `_applyColumnPrefs` | 8057 | 1 | `renderColHead` | `_applyData` |
| `_applyData` | 34412 | 37 | `_applyColumnPrefs` `_applyWarehouseRoleLabel` `_ordenarCatalogos` `_quienPreguntar` `_rebuildLocksIndex` `_refreshOpenRackDrawer` | `loadDataFromGoogle` |
| `_applyExitMatSuggest` | 16829 | 11 | `autoFillExitMatRows` `syncExitRackAvail` | — |
| `_applyIncomingSuggest` | 15969 | 34 | `_checkPriceChange` `_fillSharedFromData` `_fillSharedFromHistory` `syncMatLineQty` | `_clickIncomingSuggest` |
| `_applyMatChangeLocally` | 23575 | 31 | `_filterMatList` | `_matCall` |
| `_applyMergeLocally` | 22173 | 30 | `refreshDropdowns` | `_catBarra` `_cfgPickBarra` `_wireSimilarGroups` |
| `_applyMorningGreeting` | 33037 | 6 | `_timeOfDayGreeting` | `showMorningPopup` |
| `_applyMoveMaterial` | 28564 | 66 | `_soleRackFor` `_syncAdjustCount` `_syncMoveMatTotal` `_updateMoveSubmitState` `checkStock` `renderTransferLocPicker` `syncExitMatTotal` `syncExitRackAvail` `syncMatLineQty` `updateExitMatNameList` `updateMatLineNameList` `updateMultiExitTotal` `updateMultiMatTotal` `validateTransferRows` | `_moveTypeBarClick` |
| `_applyRowMode` | 7516 | 15 | `_rowModeHint` | `_clearRowModes` `_mountRowMode` `setRowMode` |
| `_applyStockSuggest` | 16410 | 15 | `_fillSharedFromHistory` `_listaNavegador` | — |
| `_applySysActSpot` | 18061 | 10 | — | `_renderSystemTab` |
| `_applyWarehouseRoleLabel` | 34504 | 4 | — | `_applyData` `_saveWarehouseRoleLabel` |
| `_arrastrarParaOrdenar` | 24714 | 46 | — | `addDocGroup` |
| `_attachMatLocQtyListener` | 15700 | 4 | `syncMatLineQty` | `addLocRowMat` |
| `_avatarColor` | 37679 | 5 | — | `_setAccountIdentity` |
| `_avisarUbicacion` | 26326 | 72 | `_anclaDeCampo` `_btnBusy` `_btnLabel` `_cfgAddValue` `_he` `_quitarAvisoUbic` `_ubicacionParecida` `_ubicacionesConocidas` `showToast` | — |
| `_backupNow` | 19847 | 14 | `_btnBusy` `_btnDone` `_btnReset` `_h` `_loadBackupStatus` `processMovement` `runBackupOnDemand` `showToast` | `_drawBackupBox` |
| `_barraArriba` | 34519 | 38 | `_medirBarras` | `_checkVersionMatch` `_connDatosAlDia` `setConnStatus` |
| `_barraMarcados` | 20932 | 141 | `_escAttr` `_he` `_vigilarGuardar` | `_catBarra` `_cfgPickBarra` `_locBarra` `_matBarra` `_pmDirBarra` |
| `_basicApagarAjuste` | 36842 | 7 | `_basicApagarZona` `_basicEncenderZona` | `_renderSettingsTab` |
| `_basicApagarSecciones` | 36254 | 6 | `_basicApagarZona` | `_renderSystemTab` |
| `_basicApagarZona` | 36186 | 20 | `_proPitch` | `_basicApagarAjuste` `_basicApagarSecciones` `_basicPintar` |
| `_basicCandado` | 36730 | 16 | `_proPitch` | `_basicPintar` |
| `_basicEncenderZona` | 36262 | 5 | — | `_basicApagarAjuste` |
| `_basicPestanaFuera` | 36861 | 5 | `_proPitch` | `showTab` |
| `_basicPintar` | 36754 | 61 | `_basicApagarZona` `_basicCandado` `_filterSettingsSidebar` | `applyRoleUI` |
| `_boneyardDe` | 13077 | 5 | `_normKey` | `_boneyardSync` |
| `_boneyardMarca` | 13044 | 15 | `_escAttr` `_he` | `renderStock` |
| `_boneyardSync` | 13085 | 19 | `_boneyardDe` `_he` `_origProjMostrar` | `setModalType` |
| `_borrarEnTanda` | 12039 | 15 | `_progFinBorrado` `_progPararOfrecer` `_progStart` `_tandaPaso` | `deleteSelectedMovements` |
| `_btnBusy` | 35171 | 45 | `_btnHideSiblings` `_he` | `_acWrite` `_aiSaveKey` `_avisarUbicacion` `_backupNow` `_busyRetry` `_catBarra` `_cfgAddInline` `_cfgCardAction` `_cfgPickBarra` `_commitImport` `_doDeleteIncomingItem` `_dqApply` `_eiSave` `_emailSaveAll` `_emptyTrash` `_fillMovIds` `_guardarPrecio` `_guardarUsuario_` `_loadOlderHistoryClicked` `_locBarra` `_locMarkDirty` `_matBarra` `_packsPanelAdd` `_packsPanelDelete` `_rebuildStockNow` `_restoreMovement` `_runDataCheck` `_saveCompanyProfile` `_saveDailyReport` `_saveWarehouseRoleLabel` `_sendDailyReportNow` `_spotMovementRows` `_submitAttachmentYa` `_undoImport` `_vacSubmit` `_wireSimilarGroups` `deleteUserPermanently` `runEmailImport` `saveEditMov` `saveIncomingItem` `submitLockMaterial` `submitMultiEntry` `submitMultiExit` `submitReassign` `submitReportIssue` `wizFinish` |
| `_btnDone` | 35352 | 7 | `_btnReset` | `_aiSaveKey` `_backupNow` `_dqApply` `_guardarPrecio` `_guardarUsuario_` `_incomingDeleted` `_packsPanelDelete` `_saveDailyReport` `_saveWarehouseRoleLabel` `_sendDailyReportNow` `_submitAttachmentYa` `_vacSubmit` `deleteUserPermanently` `saveIncomingItem` `submitReassign` |
| `_btnHideSiblings` | 34968 | 14 | — | `_btnBusy` |
| `_btnLabel` | 35345 | 6 | `_btnReset` | `_avisarUbicacion` `_cfgAddInline` `_cfgCardAction` `_commitImport` `_eiSave` `_emailSaveAll` `_locMarkDirty` `_mergeFailed` `_rebuildStockNow` `_rotuloHistorico` `_saveCompanyProfile` `runEmailImport` `saveEditMov` `submitLockMaterial` `submitMultiEntry` `submitMultiExit` `submitReportIssue` `wizFinish` |
| `_btnReset` | 35311 | 10 | `_btnShowSiblings` | `_acWrite` `_backupNow` `_btnDone` `_btnLabel` `_busyRetry` `_doDeleteIncomingItem` `_emptyTrash` `_emptyTrashSeguir` `_fillMovIds` `_guardarUsuario_` `_packsPanelAdd` `_restoreMovement` `_runDataCheck` `_submitAttachmentYa` `_undoImport` `_vigilarVentanasQueSeAbren` `closeModal` `saveIncomingItem` `submitReassign` |
| `_btnShowSiblings` | 34983 | 11 | — | `_btnReset` |
| `_buildRackMap` | 26603 | 16 | `nt` | `_refreshOpenRackDrawer` `openMoveContents` `openRackDrawer` `renderWarehouseMap` |
| `_buildStockDetailPanel` | 29311 | 33 | `_he` | `renderStats` |
| `_buscarGemelo` | 14036 | 22 | `_normKey` `_plegarConfundibles` | `_primerGemelo` |
| `_buscarTambienEnElArchivo` | 11624 | 3 | `_loadOlderHistoryClicked` | `renderMovements` |
| `_busyDelay` | 14492 | 4 | — | `_acWrite` `_busyRetry` `_doDeleteMovementRow` `_tandaPaso` |
| `_busyRetry` | 14764 | 21 | `_btnBusy` `_btnReset` `_busyDelay` `_isBusyError` `_setModalBusy` `showToast` | `_doDeleteIncomingItem` `saveIncomingItem` `submitMultiEntry` `submitMultiExit` |
| `_busyText` | 13838 | 5 | — | — |
| `_camaraOtraVez` | 24684 | 6 | — | `addDocGroup` |
| `_camposMas` | 13464 | 1 | — | `_plegarCamposSinUso` |
| `_camposSinUso` | 13468 | 15 | — | `_plegarCamposSinUso` |
| `_canSeeCosts` | 6921 | 3 | — | `_matLineTpl` `_renderPricesTab` `renderProjectView` `renderStats` |
| `_cargarCharts` | 34363 | 28 | — | `drawInventoryCharts` |
| `_catBarra` | 21121 | 67 | `_applyMergeLocally` `_barraMarcados` `_btnBusy` `_catMarcadas` `_cfgCall` `_h` `_mergeFailed` `_showConfirm` `loadDataFromGoogle` `mergeConfigValues` `processMovement` | `_renderCategoriesTab` |
| `_categoriaDesconocida` | 14220 | 20 | `_showConfirm` | `_errorConocido` |
| `_catHelperHtml` | 7237 | 4 | `openCategorySettings` | `_matLineTpl` `addExitMatLine` |
| `_catLabelFor` | 10368 | 13 | `nt` | `renderStock` |
| `_catMarcadas` | 21115 | 5 | — | `_catBarra` |
| `_catOptions` | 7221 | 5 | `_he` | `addExitMatLine` `openReassignModal` `refreshCategoryDropdowns` |
| `_celdaDeTarjeta` | 8042 | 8 | `_colLabel` `_escAttr` | `renderMovements` `renderStock` |
| `_cerrarYSeguir` | 24438 | 5 | `_marcarGuardando` `closeModal` | `submitMultiEntry` |
| `_cfgAdd` | 22632 | 11 | `_cfgCall` | `_renderCategoriesTab` `_renderSettingsTab` |
| `_cfgAddAll` | 25732 | 28 | `_cfgAddValue` `_progFinListas` `_progStart` `_progStep` `_recomputeCfgDeck` `_showConfirm` | `_paintDeck` |
| `_cfgAddInline` | 26179 | 16 | `_btnBusy` `_btnLabel` `_cfgAddValue` `_unqueueCfgAdd` `showToast` | `_maybeOfferCfgAdd` |
| `_cfgAddValue` | 26154 | 24 | `_h` `processMovement` `refreshDropdowns` `updateConfig` | `_avisarUbicacion` `_cfgAddAll` `_cfgAddInline` `_cfgCardAction` `_crearUbicacionYSeguir` |
| `_cfgCall` | 22674 | 36 | `_applyCfgChangeLocally` `_cfgSetBusy` `_h` `_humanErr` `_isBusyError` `_itemsBy` `_rowLeaveAll` `_settingMsg` `processMovement` `updateConfig` | `_catBarra` `_cfgAdd` `_cfgPickBarra` |
| `_cfgCardAction` | 25794 | 60 | `_btnBusy` `_btnLabel` `_cfgAddValue` `_cfgHayVuelo` `_cfgKey` `_deckCardLeave` `_dismissCfgAdd` `_progFinListas` `_progStart` `_progStep` `_recomputeCfgDeck` `showToast` | `_paintDeck` `_syncCfgBell` |
| `_cfgHayVuelo` | 25791 | 1 | — | `_cfgCardAction` |
| `_cfgHintFor` | 25294 | 4 | `_anclaDeCampo` | `_clearCfgHint` |
| `_cfgKey` | 25383 | 1 | — | `_cfgCardAction` `_clearTypedCfgValue` `_dismissCfgAdd` `_noteTypedCfgValue` `_recomputeCfgDeck` `_renderCfgDeck` `_syncCfgBell` `_unqueueCfgAdd` |
| `_cfgKnownValues` | 25215 | 11 | — | `_maybeOfferCfgAdd` `_recomputeCfgDeck` `_renderCfgDeck` |
| `_cfgMarcados` | 20787 | 5 | — | `_cfgPickBarra` |
| `_cfgNorm` | 21977 | 3 | — | `_cfgSimilar` `_simGroupKey` |
| `_cfgPickBarra` | 20800 | 71 | `_applyMergeLocally` `_barraMarcados` `_btnBusy` `_cfgCall` `_cfgMarcados` `_h` `_itemsBy` `_mergeFailed` `_rowLeaveAll` `_showConfirm` `loadDataFromGoogle` `mergeConfigValues` `processMovement` | `_cfgPickWire` |
| `_cfgPickWire` | 20793 | 6 | `_cfgPickBarra` | `_renderSettingsTab` |
| `_cfgScheduleDim` | 25974 | 6 | — | `_deckApply` `_renderCfgDeck` `_renderSysDeck` `_renderTodoDeck` |
| `_cfgSetBusy` | 22663 | 11 | — | `_cfgCall` |
| `_cfgSimilar` | 21985 | 29 | `_cfgNorm` | `_renderSimilarGroups` |
| `_cfgWake` | 25981 | 5 | — | `_deckApply` `_renderCfgDeck` `_renderSysDeck` `_renderTodoDeck` |
| `_checkExitMatSuggest` | 16800 | 28 | `_he` `_positionSuggestBox` `nt` | `addExitMatLine` |
| `_checkIncomingSuggest` | 15885 | 56 | `_clickIncomingSuggest` `_clickStockMatchSuggest` `_escAttr` `_incQtyText` `_incStillPending` `_isoDate` `_positionSuggestBox` `_stockMatchesFor` `nt` | `_matLineTpl` |
| `_checkPriceChange` | 15859 | 25 | `_normKey` | `_applyIncomingSuggest` `_clickStockMatchSuggest` `_matLineTpl` |
| `_checkStockSuggest` | 16376 | 33 | `_fueraSugerir` `_he` `_listaNavegador` `_positionSuggestBox` `nt` | — |
| `_checkVersionMatch` | 34567 | 25 | `_barraArriba` | `loadDataFromGoogle` |
| `_cierreDeTanda` | 14640 | 11 | `_h` `_reloadWhenIdle` `processMovement` | `_delPump` `_wqPump` |
| `_classifyLocation` | 26633 | 10 | — | `renderWarehouseMap` |
| `_clearCfgHint` | 25299 | 4 | `_cfgHintFor` | `_maybeOfferCfgAdd` |
| `_clearEditGapMarks` | 37956 | 8 | — | `_fillEditGapsFromHistory` |
| `_clearErrorLog` | 22415 | 37 | `_drawErrorLog` `_h` `_showConfirm` `clearErrorLog` `processMovement` `showToast` | `_drawErrorLog` |
| `_clearMovSelection` | 11790 | 8 | `_syncMovSelectAll` `_updateMovActionBar` | `saveEditMov` `showTab` |
| `_clearRowModes` | 20690 | 9 | `_applyRowMode` | `closeModal` `openSettingsModal` `showTab` `switchSettingsTab` |
| `_clearTypedCfgValue` | 25358 | 8 | `_cfgKey` `_recomputeCfgDeck` | `_maybeOfferCfgAdd` |
| `_clickIncomingSuggest` | 15963 | 5 | `_applyIncomingSuggest` | `_checkIncomingSuggest` |
| `_clickStockMatchSuggest` | 15950 | 11 | `_checkPriceChange` `_fillSharedFromHistory` | `_checkIncomingSuggest` |
| `_coClearLogo` | 17983 | 1 | `_renderCompanyTab` | `_renderCompanyTab` |
| `_coCurrentLogoUrl` | 17759 | 5 | — | `_coLogoBoxHtml` `_renderCompanyTab` |
| `_colBarEl` | 8190 | 1 | — | `_setColBarMode` |
| `_colCfg` | 7824 | 1 | — | `_colDef` `_colHeadRowHtml` `_colHidden` `_colOrder` `_defaultColOrder` `_fijarMinTabla` `_migratedHidden` `_saveColView` `_wireColEdit` `finishColEdit` `renderColHead` `resetColEdit` `toggleColEdit` |
| `_colDef` | 8014 | 5 | `_colCfg` | `_colHeadRowHtml` `_colLabel` `_colOrder` `finishColEdit` |
| `_colHeadRowHtml` | 8061 | 67 | `_colCfg` `_colDef` `_colHidden` `_colLabel` `_colOrder` `_colSuppressed` `_escAttr` `_he` | `renderColHead` `renderMovements` |
| `_colHidden` | 7926 | 8 | `_colCfg` `_mergedHidden` `_migratedHidden` | `_colHeadRowHtml` `_visibleColCount` `_wireColEdit` `renderMovements` `renderStock` |
| `_colLabel` | 8051 | 5 | `_colDef` `_labelKey` | `_celdaDeTarjeta` `_colHeadRowHtml` |
| `_collectDocGroups` | 25002 | 21 | — | `submitAttachment` `submitMultiEntry` |
| `_coLogoBoxHtml` | 17765 | 10 | `_coCurrentLogoUrl` `_escAttr` | `_renderCompanyTab` |
| `_coLogoPick` | 17973 | 9 | `_renderCompanyTab` `_resizeLogoFile` | `_renderCompanyTab` |
| `_colOrder` | 7849 | 48 | `_colCfg` `_colDef` `_defaultColOrder` | `_colHeadRowHtml` `_visibleColCount` `_wireColEdit` `renderMovements` `renderStock` |
| `_colSuppressed` | 7920 | 5 | — | `_colHeadRowHtml` `_visibleColCount` `renderStock` |
| `_commitImport` | 20427 | 64 | `_btnBusy` `_btnLabel` `_drawImportHistory` `_h` `_impEstado` `_numMiles` `_progEnd` `_progStart` `commitImport` `loadDataFromGoogle` `processMovement` `showToast` | `_impPintarTabla` |
| `_compressImage` | 24930 | 70 | — | `_handlePhotoFiles` `_handleRackPhotoFileChange` |
| `_confirmCancel` | 37857 | 5 | — | — |
| `_confirmOk` | 37852 | 5 | — | — |
| `_connDatosAlDia` | 37052 | 8 | `_barraArriba` | `loadDataFromGoogle` |
| `_costLabelFor` | 15332 | 4 | — | `_matLineTpl` `_syncCostLabel` |
| `_coUndoLogo` | 17984 | 1 | `_renderCompanyTab` | `_renderCompanyTab` |
| `_countMoveMaterialLines` | 10348 | 16 | — | `_moveTypeBarClick` |
| `_crearUbicacionYSeguir` | 13977 | 15 | `_cfgAddValue` `showToast` | `_ubicacionDesconocida` |
| `_csvCell` | 26555 | 5 | — | `exportMovementsCSV` `exportProjectCSV` |
| `_dataUrlToBlob` | 28785 | 9 | — | `openMediaPreview` |
| `_dayLabel` | 31147 | 5 | — | `renderIncomingWeekGrid` |
| `_debounce` | 35858 | 4 | — | — |
| `_deckAnclarFondo` | 26054 | 14 | `_deckSoltarFondo` `_deckTopado` | `_deckApply` |
| `_deckApply` | 26069 | 18 | `_cfgScheduleDim` `_cfgWake` `_deckAnclarFondo` `_deckSoltarFondo` | `_deckEnter` `_deckLeave` `_deckTogglePin` |
| `_deckCardLeave` | 25519 | 6 | `_deckSalidaMs` | `_cfgCardAction` `_dismissSysCard` `_unqueueCfgAdd` |
| `_deckEnter` | 26088 | 5 | `_deckApply` | — |
| `_deckLeave` | 26094 | 4 | `_deckApply` | — |
| `_deckSalidaMs` | 25494 | 9 | — | `_deckCardLeave` |
| `_deckSoltarFondo` | 26049 | 4 | — | `_deckAnclarFondo` `_deckApply` |
| `_deckTogglePin` | 26099 | 4 | `_deckApply` | — |
| `_deckTopado` | 26044 | 4 | — | `_deckAnclarFondo` |
| `_defaultColOrder` | 7826 | 1 | `_colCfg` | `_colOrder` `resetColEdit` |
| `_delEnqueue` | 12237 | 1 | `_delPump` | `_doDeleteMovementRow` |
| `_delPump` | 12239 | 9 | `_cierreDeTanda` | `_delEnqueue` |
| `_dismissCfgAdd` | 25391 | 5 | `_cfgKey` `_loadDismissed` | `_cfgCardAction` |
| `_dismissNudge` | 9133 | 7 | `_nudgeQuietFor` | `_showSetupNudge` |
| `_dismissSimGroup` | 22027 | 5 | `_loadSimDismissed` `_simGroupKey` | `_wireSimilarGroups` |
| `_dismissSysCard` | 34670 | 22 | `_deckCardLeave` `_h` `_renderSysDeck` `dismissSystemCard` `processMovement` | `_paintDeck` `_syncCfgBell` |
| `_displayRole` | 6917 | 1 | — | `_roleBadge` `_setAccountIdentity` `renderActiveUsers` |
| `_distanciaTexto` | 33560 | 16 | — | `_dominioParecido` |
| `_docsAbrir` | 25036 | 7 | — | `_docsPlegar` |
| `_docsConContenido` | 25047 | 10 | — | `_docsPlegar` |
| `_docsPlegar` | 25058 | 8 | `_docsAbrir` `_docsConContenido` | `resetDocBuilder` |
| `_doDeleteIncomingItem` | 30826 | 34 | `_btnBusy` `_btnReset` `_busyRetry` `_h` `_incomingDeleted` `_stripTags` `deleteIncoming` `processMovement` `showToast` | `deleteIncomingItem` |
| `_doDeleteMovementRow` | 12253 | 142 | `_aplicarStockDelServidor` `_busyDelay` `_delEnqueue` `_h` `_hayMasEscrituras` `_isBusyError` `_isGoneError` `_marcarAplazable` `_movByRowIdx` `_movRowEl` `_progStep` `_reloadWhenIdle` `_rowLeave` `_stripTags` `_sysCacheDrop` `manageMaterial` `processMovement` `renderAll` `showToast` | `deleteMovementRow` `deleteSelectedMovements` |
| `_dominioParecido` | 33577 | 19 | `_distanciaTexto` | `saveUser` |
| `_doUnlockMany` | 27033 | 44 | `_aplicarCandados` `_h` `_repintarCajonSiProcede` `_stripTags` `processMovement` `renderStock` `renderWarehouseMap` `showToast` `unlockMaterials` | `releaseEmptyReservationsConfirm` |
| `_doUnlockMaterial` | 29197 | 67 | `_acWrite` `_aplicarCandados` `_h` `_humanErr` `_lockById` `_rebuildLocksIndex` `_repintarTrasReserva` `_stripTags` `showToast` `unlockMaterial` | `unlockMaterialConfirm` |
| `_downloadImportTemplate` | 19955 | 9 | — | `_renderImportTab` |
| `_dqApply` | 19371 | 48 | `_acWrite` `_btnBusy` `_btnDone` `_h` `_reloadWhenIdle` `applyDataQualityFix` | `_dqCard` |
| `_dqCard` | 19239 | 103 | `_dqApply` `_escAttr` `_he` | `_drawDataCheck` |
| `_drawAiBox` | 19435 | 15 | `_aiRemoveKey` `_aiShowForm` `_he` | `_loadAiStatus` |
| `_drawBackupBox` | 19713 | 113 | `_backupNow` `_fmtWhen` `_he` `_toggleBackup` | `_loadBackupStatus` `_toggleBackup` |
| `_drawDailyReport` | 19096 | 55 | `_he` `_hourLabel` `_saveDailyReport` `_sendDailyReportNow` `_vigilarGuardar` | `_loadDailyReport` `_saveDailyReport` |
| `_drawDataCheck` | 19343 | 27 | `_dqCard` `_runDataCheck` | `_renderSystemTab` `_runDataCheck` |
| `_drawErrorLog` | 22353 | 58 | `_clearErrorLog` `_errLogFilaHtml` `_errLogPintarContador` `_he` `_refrescarErrorLog` | `_clearErrorLog` `_errorLogMeterArriba` `_loadSettings` `_refrescarErrorLog` `_renderErrorLogTab` |
| `_drawImportHistory` | 20512 | 27 | `_escAttr` `_fmtWhen` `_he` `_loadImportHistory` `_undoImport` | `_commitImport` `_loadImportHistory` `_renderImportTab` `_undoImport` |
| `_drawPmDirectory` | 22490 | 26 | `_he` `_pmDirAdd` `_pmDirBarra` | `_loadSettings` `_renderPmDirectoryTab` |
| `_drawSpaceBox` | 19558 | 57 | `_fmtInt` `_fmtYears` `_he` | `_loadSpaceUsage` |
| `_eiPayload` | 30986 | 19 | — | `_eiSave` |
| `_eiSave` | 31011 | 24 | `_btnBusy` `_btnLabel` `_eiPayload` `_h` `addIncoming` `processMovement` `showToast` | `_emailSaveAll` `_renderEmailDrafts` |
| `_eiSkip` | 31006 | 4 | — | `_renderEmailDrafts` |
| `_eiSyncMode` | 30975 | 10 | — | `_renderEmailDrafts` |
| `_emailImportBack` | 30884 | 5 | — | — |
| `_emailSaveAll` | 31038 | 16 | `_btnBusy` `_btnLabel` `_eiSave` `closeModal` `loadDataFromGoogle` `showToast` | — |
| `_emptyTrash` | 18804 | 54 | `_acWrite` `_btnBusy` `_btnReset` `_emptyTrashSeguir` `_h` `_humanErr` `_loadTrash` `_progEnd` `_progStart` `_rowLeaveAll` `_showConfirm` `_sysCacheDrop` `manageMaterial` `showToast` | `_paintTrash` |
| `_emptyTrashSeguir` | 18779 | 24 | `_acWrite` `_btnReset` `_h` `_humanErr` `_loadTrash` `_progEnd` `_sysCacheDrop` `manageMaterial` `showToast` | `_emptyTrash` |
| `_enModoTarjeta` | 11011 | 3 | — | `_sincronizarTarjetas` `_wireTarjetas` |
| `_enterGatedScreen` | 33839 | 10 | — | `_showAccessDeniedScreen` `_showGoogleSignIn` |
| `_entradasDeLaEntrega` | 29879 | 8 | — | `_incRowHtml` `_ofrecerCorregirLaEntrada` `_verLaEntradaDeLaEntrega` |
| `_entryFromIncoming` | 30105 | 66 | `_updateMoveSubmitState` `nt` `openMoveModal` `showToast` `syncMatLineQty` `updateMatLineNameList` `updateMultiMatTotal` | `_todoDo` `saveIncomingItem` |
| `_entryTodoResolve` | 34823 | 7 | `_todoDrop` | `submitMultiEntry` `submitMultiExit` |
| `_entryUnitCost` | 15583 | 11 | `_packFactor` | `submitMultiEntry` |
| `_equisAncho` | 25265 | 10 | — | `_equisMedir` `_ponerEquis` |
| `_equisMedir` | 25282 | 6 | `_equisAncho` | `_vigilarVentanasQueSeAbren` `openMoveModal` `showTab` |
| `_equisTrasPintar` | 36823 | 3 | `_ponerEquis` | `_renderSettingsTab` |
| `_eraDeLaMisma` | 7973 | 6 | — | `_mergedHidden` |
| `_errLogClave` | 22296 | 4 | — | `_errorLogFilasNuevas` |
| `_errLogFilaHtml` | 22342 | 10 | `_he` | `_drawErrorLog` `_errorLogMeterArriba` |
| `_errLogFiltroActual` | 22282 | 4 | — | `_errorLogMeterArriba` `_loadSettings` `_refrescarErrorLog` |
| `_errLogPintarContador` | 22329 | 6 | — | `_drawErrorLog` `_errorLogMeterArriba` |
| `_errorConocido` | 14326 | 8 | `_categoriaDesconocida` `_gemeloConfundible` `_reservaImpide` `_shortStockFix` `_ubicacionDesconocida` | `_vacSubmit` `submitMultiEntry` `submitMultiExit` `submitReassign` |
| `_errorLogFilasNuevas` | 22291 | 5 | `_errLogClave` | `_refrescarErrorLog` |
| `_errorLogMeterArriba` | 22304 | 22 | `_drawErrorLog` `_errLogFilaHtml` `_errLogFiltroActual` `_errLogPintarContador` | `_refrescarErrorLog` |
| `_escAbrir` | 32294 | 60 | `_escLatido` `_escMensajeNo` `_escPintar` `_escReset` `_escSePuede` `_showConfirm` | — |
| `_escAcciones` | 32140 | 21 | — | `_escPintar` |
| `_esCampoDeUbicacion` | 26309 | 11 | `_esSitioDeFuera` | `_ponerUbicacion` `_primeraUbicacionMala` |
| `_escAttr` | 23632 | 4 | — | `_barraMarcados` `_boneyardMarca` `_celdaDeTarjeta` `_checkIncomingSuggest` `_coLogoBoxHtml` `_colHeadRowHtml` `_dqCard` `_drawImportHistory` `_impPintarTabla` `_incItemHtml` `_infoIc` `_levelsCell` `_locBloqueHuerfanas` `_monItemHtml` `_monToggleItem` `_offerAlsoArrived` `_onIncFileChange` `_packAsk` `_packsPanelAdd` `_paintTrash` `_personShow` `_preciosFiltrar` `_rdwBoton` `_renderCategoriesTab` `_renderCompanyTab` `_renderEmailDrafts` `_renderLocGroup` `_renderMonitor` `_renderPermissionsTab` `_renderPricesTab` `_renderReportIssuePreview` `_renderUsersTable` `_reservasTiraHtml` `_syncTransferSrcRacks` `_trashDrop` `_userCellHtml` `_userInlineHtml` `_wizDibuja` `_wizDrawUsers` `addExitLocRowMat` `openMoveContents` `renderDocLinks` `renderMovements` `renderStock` `renderTransferLocPicker` `wizRender` |
| `_escCerrar` | 32478 | 12 | — | `_escHacer` |
| `_escDeLaImagen` | 32441 | 22 | `_escPintar` `_escPitar` `_escRecibir` | `_escFoto` |
| `_escFoto` | 32399 | 24 | `_escDeLaImagen` `_escPintar` | — |
| `_escHacer` | 32164 | 28 | `_escCerrar` `_prefillMoveModalMaterial` `openMoveModal` `openRackDrawer` | `_escPintar` |
| `_escLatido` | 32359 | 19 | `_escPintar` `_escPitar` `_escRecibir` | `_escAbrir` |
| `_escLeer` | 32081 | 20 | — | `_escRecibir` |
| `_escMensajeNo` | 32239 | 25 | — | `_escAbrir` |
| `_escPintar` | 32494 | 28 | `_escAcciones` `_escHacer` `_he` | `_escAbrir` `_escDeLaImagen` `_escFoto` `_escLatido` |
| `_escPintarBoton` | 32278 | 15 | `_escSePuede` | `applyRoleUI` |
| `_escPitar` | 32466 | 11 | — | `_escDeLaImagen` `_escLatido` |
| `_escRecibir` | 32112 | 19 | `_escLeer` | `_escDeLaImagen` `_escLatido` |
| `_escReset` | 32107 | 3 | — | `_escAbrir` |
| `_escSePuede` | 32200 | 38 | — | `_escAbrir` `_escPintarBoton` |
| `_esSitioDeFuera` | 26284 | 3 | — | `_esCampoDeUbicacion` |
| `_exitBloqueado` | 10212 | 16 | `_findLock` | `exitSelectedStock` |
| `_exitLiveNotice` | 16241 | 44 | `_he` `_normKey` `_qty` `_qtyText` `nt` | `_refreshOpenExitForm` |
| `_falloDeEntorno` | 24327 | 4 | — | `submitMultiEntry` |
| `_fetchPrivateFile` | 10829 | 13 | `_privLater` `_privPump` `extractDriveId` | `_privImgTag` `_privPump` `applyCompanyBranding` `openMediaPreview` |
| `_fijarMinTabla` | 8168 | 12 | `_anchoDeclarado` `_colCfg` | `renderColHead` `renderMovements` |
| `_filaFantasma` | 24392 | 12 | `_he` | `_marcarGuardando` |
| `_fillEditGapsFromHistory` | 37965 | 44 | `_clearEditGapMarks` `nt` | `openEditMovModal` |
| `_fillExitLinesFrom` | 10304 | 15 | `addExitMatLine` `autoFillExitMatRows` `nt` `updateMultiExitTotal` | `_moveTypeBarClick` `exitSelectedStock` |
| `_fillMovIds` | 19041 | 25 | `_acWrite` `_btnBusy` `_btnReset` `_h` `_loadMovIdStatus` `_showConfirm` `_sysCacheDrop` `showToast` | `_paintMovIdStatus` |
| `_fillQtyFromAvail` | 13688 | 6 | — | `checkStock` |
| `_fillSharedFromData` | 16018 | 24 | — | `_applyIncomingSuggest` `_fillSharedFromHistory` |
| `_fillSharedFromHistory` | 16044 | 14 | `_fillSharedFromData` `nt` | `_applyIncomingSuggest` `_applyStockSuggest` `_clickStockMatchSuggest` `addMatLine` |
| `_filterMatList` | 23360 | 31 | `_he` `_matBarra` `catBadge` | `_applyMatChangeLocally` `_loadMatList` `_loadSettings` `_renderMaterialsTab` |
| `_filterSettingsSidebar` | 17424 | 25 | `_settingsTabVisible` | `_basicPintar` `openSettingsModal` |
| `_filtrarAlEscribir` | 35883 | 13 | — | — |
| `_findLock` | 7053 | 1 | `_normKey` | `_exitBloqueado` `_rdwMoveFromDrawer` `_rdwReassignFromDrawer` `_stockLocks` `openMoveContents` `openRackDrawer` `openReassignModal` `syncExitRackAvail` `validateTransferRows` |
| `_findSimilarMaterial` | 25092 | 29 | `nt` | `triggerSimilarCheck` |
| `_firmaDeAjustes` | 17544 | 4 | — | `_refrescarAjustesAbiertos` `_renderSettingsTab` |
| `_fitAppLogo` | 9152 | 16 | `_syncBrandWidth` | `applyCompanyBranding` |
| `_flashModalHeader` | 24282 | 5 | — | `_reabrirConLoEscrito` `closeIfOutside` |
| `_floatPlace` | 23713 | 18 | — | `_personFollow` `_personShow` `_tipPlace` |
| `_fmtInt` | 19547 | 1 | — | `_drawSpaceBox` |
| `_fmtMB` | 24780 | 1 | — | `_handlePhotoFiles` |
| `_fmtWhen` | 34612 | 9 | — | `_drawBackupBox` `_drawImportHistory` `_impCabecera` `_paintTrash` `_renderSysDeck` `_renderSystemTab` `_renderTodoDeck` `_syncCfgBell` |
| `_fmtYears` | 19551 | 6 | — | `_drawSpaceBox` |
| `_focusMoveName` | 28653 | 13 | `_moveNameEl` | `_moveTypeBarClick` `openMoveModal` |
| `_fueraAplicar` | 16715 | 61 | `_listaNavegador` `_syncMoveMatTotal` `nt` | — |
| `_fueraCat` | 16469 | 1 | — | `_fueraOrigenAuto` `_fueraSugerir` |
| `_fueraDelMaterial` | 16640 | 7 | `nt` | `_fueraOrigenAuto` |
| `_fueraNum` | 16475 | 3 | — | `_fueraSugerir` |
| `_fueraOlvidar` | 16461 | 4 | — | `setModalType` |
| `_fueraOrigenAuto` | 16653 | 46 | `_fueraCat` `_fueraDelMaterial` `_fueraSugerir` `_listaNavegador` `_syncMoveMatTotal` `nt` | — |
| `_fueraPedir` | 16479 | 26 | `getOutstandingBySite` | `_fueraSugerir` |
| `_fueraSobrante` | 16592 | 20 | `nt` | — |
| `_fueraSugerir` | 16506 | 71 | `_fueraCat` `_fueraNum` `_fueraPedir` `_he` `_listaNavegador` `_positionSuggestBox` `nt` | `_checkStockSuggest` `_fueraOrigenAuto` |
| `_gemeloConfundible` | 14078 | 55 | `_showConfirm` | `_errorConocido` |
| `_guardarPrecio` | 22986 | 48 | `_btnBusy` `_btnDone` `_h` `_preciosFiltrar` `_preciosPintarCuerpo` `_stripTags` `processMovement` `setMaterialPrice` `showToast` | `_preciosFiltrar` |
| `_guardarUsuario_` | 33753 | 67 | `_btnBusy` `_btnDone` `_btnReset` `_h` `_isoDate` `_renderUsersTable` `_sysCachePut` `_userFormMsg` `addUser` `closeModal` `processMovement` `resetUserForm` `showToast` `updateUser` | `saveUser` |
| `_h` | 6939 | 1 | — | `_aiRemoveKey` `_aiSaveKey` `_alsoArrivedSave` `_backupNow` `_catBarra` `_cfgAddValue` `_cfgCall` `_cfgPickBarra` `_cierreDeTanda` `_clearErrorLog` `_commitImport` `_dismissSysCard` `_doDeleteIncomingItem` `_doDeleteMovementRow` `_doUnlockMany` `_doUnlockMaterial` `_dqApply` `_eiSave` `_emptyTrash` `_emptyTrashSeguir` `_fillMovIds` `_guardarPrecio` `_guardarUsuario_` `_handleRackPhotoFileChange` `_initMultiMatSection` `_loadAiStatus` `_loadBackupStatus` `_loadDailyReport` `_loadImportHistory` `_loadMatList` `_loadMovIdStatus` `_loadMoves` `_loadOlderHistoryClicked` `_loadSettings` `_loadSpaceUsage` `_loadTrash` `_loadUsersTable` `_locBarra` `_locMarkDirty` `_matCall` `_packSave` `_packsPanelAdd` `_packsPanelDelete` `_packsPanelEdit` `_parseImportSheet` `_pmDirAdd` `_pmDirDelete` `_propagarALaEntrada` `_quitarFotoDeEstante` `_rebuildStockNow` `_refrescarErrorLog` `_renderPmDirectoryTab` `_reportClientError` `_restoreMovement` `_runDataCheck` `_saveArchiveCutoff` `_saveCompanyProfile` `_saveDailyReport` `_savePermSwitch` `_saveWarehouseRoleLabel` `_sendDailyReportNow` `_spotMovementRows` `_submitAttachmentYa` `_tandaPaso` `_toggleBackup` `_undoImport` `_vacDeshacerAhora` `_vacSubmit` `_wireSimilarGroups` `deleteUserPermanently` `finishColEdit` `resetColEdit` `runEmailImport` `saveEditMov` `saveIncomingItem` `saveMonitorSettings` `submitLockMaterial` `submitMultiEntry` `submitMultiExit` `submitReassign` `submitReportIssue` `toggleSelectedUsers` |
| `_handleNeedsSetup` | 8539 | 18 | `_he` `wizStart` | `loadDataFromGoogle` |
| `_handlePhotoFiles` | 24818 | 34 | `_addRejectedFileChip` `_compressImage` `_fmtMB` `_he` `_updateDocPhotoCount` `showToast` | `addDocGroup` |
| `_handleRackPhotoFileChange` | 28949 | 41 | `_compressImage` `_h` `_progEnd` `_progStart` `_stripTags` `processMovement` `renderStock` `renderWarehouseMap` `showToast` `uploadRackPhoto` | — |
| `_hasRejectedFiles` | 24804 | 4 | — | `_syncSaveDisabledForBadFiles` |
| `_hayEntregasAtadas` | 29893 | 7 | — | `_incRowHtml` |
| `_hayMasEscrituras` | 14630 | 3 | — | `_doDeleteMovementRow` `_marcarAplazable` `_refrescarAjustesAbiertos` |
| `_he` | 23627 | 4 | — | `_avisarUbicacion` `_barraMarcados` `_boneyardMarca` `_boneyardSync` `_btnBusy` `_buildStockDetailPanel` `_catOptions` `_checkExitMatSuggest` `_checkStockSuggest` `_colHeadRowHtml` `_dqCard` `_drawAiBox` `_drawBackupBox` `_drawDailyReport` `_drawErrorLog` `_drawImportHistory` `_drawPmDirectory` `_drawSpaceBox` `_errLogFilaHtml` `_escPintar` `_exitLiveNotice` `_filaFantasma` `_filterMatList` `_fueraSugerir` `_handleNeedsSetup` `_handlePhotoFiles` `_impCabecera` `_impPintarTabla` `_importSheetPickerHtml` `_incDupPreguntar` `_incItemHtml` `_incRowHtml` `_labelHtml` `_llenarFiltroDeEstado` `_loadMatList` `_loadUsersTable` `_locBloqueHuerfanas` `_locLabelHtml` `_monItemHtml` `_monToggleItem` `_offerAlsoArrived` `_onIncFileChange` `_openLabels` `_packAsk` `_packsPanelAdd` `_paintMoves` `_paintTrash` `_parseImportSheet` `_personShow` `_preciosFiltrar` `_preciosPintarCuerpo` `_privImgTag` `_proToast` `_refrescarErrorLog` `_refreshPmDatalist` `_renderAttachExistingDocs` `_renderCategoriesTab` `_renderCfgDeck` `_renderEmailDrafts` `_renderLocGroup` `_renderMonitor` `_renderPacksPanel` `_renderPermissionsTab` `_renderPmDirectoryTab` `_renderPricesTab` `_renderSettingsTab` `_renderSimilarGroups` `_renderSysDeck` `_renderSystemTab` `_renderTodoDeck` `_renderUsersTable` `_reservasTiraHtml` `_roleBadge` `_rowModeBarHtml` `_setAccountIdentity` `_showAccessDeniedScreen` `_showGoogleSignIn` `_showPrompt` `_showSetupNudge` `_syncCfgBell` `_syncCostLabel` `_syncPackNote` `_syncTransferSrcRacks` `_sysActRefHtml` `_sysCajaInicial` `_sysLoad` `_userCellHtml` `_userInlineHtml` `addDocGroup` `catBadge` `checkStock` `loadDataFromGoogle` `openIncomingModal` `openMediaPreview` `openMoveContents` `openRackDrawer` `openReassignModal` `renderActiveUsers` `renderDocLinks` `renderIncomingTable` `renderMovements` `renderProjectView` `renderStock` `renderTransferLocPicker` `renderWarehouseMap` `showToast` `stockBadge` `wizFinish` `wizRender` |
| `_hideSplash` | 35834 | 12 | — | `loadDataFromGoogle` `setConnStatus` |
| `_hourLabel` | 19084 | 5 | — | `_drawDailyReport` |
| `_humanErr` | 14516 | 14 | `_stripTags` | `_acWrite` `_cfgCall` `_doUnlockMaterial` `_emptyTrash` `_emptyTrashSeguir` `_matCall` `_mergeFailed` `_restoreMovement` `_runDataCheck` `_vacDeshacerAhora` `_vacSubmit` `saveEditMov` |
| `_idDeDespliegue` | 33934 | 4 | — | `_startGoogleLogin` |
| `_impCabecera` | 20168 | 50 | `_fmtWhen` `_he` `_importSheetPickerHtml` | `_renderImportPreview` |
| `_impErroresDeFila` | 20104 | 11 | — | `_impFilaCon` |
| `_impEstado` | 20245 | 16 | `_impFilaCon` | `_commitImport` `_impPintarTabla` |
| `_impFilaCon` | 20118 | 18 | `_impErroresDeFila` `_qty` | `_impEstado` `_impPintarTabla` |
| `_importSheetPickerHtml` | 20046 | 12 | `_he` | `_impCabecera` `_parseImportSheet` |
| `_impPintarTabla` | 20262 | 143 | `_commitImport` `_escAttr` `_he` `_impEstado` `_impFilaCon` `_numMiles` | `_renderImportPreview` |
| `_incAplicarLocal` | 30217 | 48 | `_limpiarNombre` | `saveIncomingItem` |
| `_incCamposBuscables` | 29773 | 3 | — | `renderIncomingTable` |
| `_incDateLabel` | 30044 | 7 | — | `_incDupFilas` `_incItemHtml` `_incRowHtml` `_offerAlsoArrived` |
| `_incDiasEntre` | 30301 | 6 | — | `_incFechasCerca` |
| `_incDupCrearIgual` | 30444 | 7 | `closeModal` | — |
| `_incDupEditarLaQueExiste` | 30431 | 10 | `closeModal` `openIncomingModal` `showToast` | — |
| `_incDupFilas` | 30354 | 16 | `_incDateLabel` `_qtyText` | `_incDupPreguntar` |
| `_incDuplicados` | 30321 | 26 | `_incFechasCerca` `nt` | `saveIncomingItem` |
| `_incDupPreguntar` | 30371 | 57 | `_he` `_incDupFilas` `nt` | `saveIncomingItem` |
| `_incEntryWhere` | 31359 | 18 | `_incMatchesMove` | `showMorningPopup` |
| `_incFechasCerca` | 30314 | 4 | `_incDiasEntre` | `_incDuplicados` |
| `_incFirstDocUrl` | 30794 | 1 | — | `_incItemHtml` `_incRowHtml` `openIncomingModal` |
| `_incInWeek` | 31238 | 7 | `_weekBounds` | `_weekArrivals` |
| `_incIsOverdue` | 30065 | 4 | — | `_incRowHtml` `renderIncomingTable` |
| `_incItemHtml` | 30686 | 55 | `_escAttr` `_he` `_incDateLabel` `_incFirstDocUrl` `_incQtyText` `catBadge` | `renderIncomingWeekGrid` `showMorningPopup` |
| `_incMatchesMove` | 31344 | 14 | `_incOnDay` `nt` | `_alsoArrivedCandidates` `_incEntryWhere` |
| `_incomingDeleted` | 30860 | 8 | `_btnDone` `closeModal` `loadDataFromGoogle` `showToast` | `_doDeleteIncomingItem` |
| `_incOnDay` | 30058 | 6 | — | `_incMatchesMove` `_weekArrivals` `checkMorningPopup` `renderIncomingWeekGrid` `showMorningPopup` |
| `_incQtyText` | 30788 | 4 | — | `_checkIncomingSuggest` `_incItemHtml` |
| `_incRowHtml` | 29903 | 41 | `_entradasDeLaEntrega` `_hayEntregasAtadas` `_he` `_incDateLabel` `_incFirstDocUrl` `_incIsOverdue` `_isoDate` `_privImgTag` `catBadge` | `renderIncomingTable` |
| `_incSetCategory` | 30762 | 18 | — | `openIncomingModal` |
| `_incStillPending` | 31197 | 16 | — | `_alsoArrivedCandidates` `_checkIncomingSuggest` `_overdueThisWeek` `_thisWeeksDeliveries` `checkMorningPopup` |
| `_incSyncDateMode` | 30028 | 13 | — | `openIncomingModal` |
| `_infoIc` | 23640 | 3 | `_escAttr` | `_renderCompanyTab` `_renderPermissionsTab` `_renderSystemTab` `_statLabel` `_syncPackCostMath` |
| `_initialsFor` | 37666 | 8 | — | `_setAccountIdentity` |
| `_initModalShield` | 24236 | 8 | `_onShieldKeydown` `_shieldObserve` `_syncModalShield` | — |
| `_initMultiExitSection` | 16072 | 9 | `addExitMatLine` `toggleExitSameDestination` | `setModalType` |
| `_initMultiMatSection` | 15818 | 17 | `_h` `_pmDirPoner` `_refreshPmDatalist` `addMatLine` `getPmDirectory` `processMovement` `toggleEntrySameInfo` | `setModalType` |
| `_initMultiTransferSection` | 12880 | 10 | `addTransferRow` | `openMoveModal` `setModalType` |
| `_isBusyError` | 13819 | 4 | — | `_acWrite` `_busyRetry` `_cfgCall` `_doDeleteMovementRow` `_mergeFailed` `_tandaPaso` |
| `_isForeignError` | 6956 | 5 | — | `_reportClientError` |
| `_isGoneError` | 13832 | 4 | — | `_doDeleteMovementRow` |
| `_isoDate` | 31078 | 7 | — | `_checkIncomingSuggest` `_guardarUsuario_` `_incRowHtml` `_refreshMorningPopup` `_thisWeeksDeliveries` `_todayIso` `_weekBounds` `checkMorningPopup` `closeMorningPopup` `openIncomingModal` `openWeekSchedule` `renderIncomingTable` `renderIncomingWeekGrid` `submitReassign` |
| `_isPackUnit` | 15343 | 1 | — | `_packFactor` `_syncPackNote` |
| `_itemsBy` | 35063 | 11 | — | `_cfgCall` `_cfgPickBarra` `_locBarra` `_pmDirDelete` |
| `_labelHtml` | 31924 | 41 | `_he` `_labelQr` `_labelValClass` `_qtyText` | `_labelsPrint` `_labelsRedraw` |
| `_labelKey` | 8023 | 1 | — | `_colLabel` `finishColEdit` |
| `_labelQr` | 31905 | 8 | `_labelQrTexto` `qrSvg` | `_labelHtml` |
| `_labelQrTexto` | 31892 | 8 | — | `_labelQr` |
| `_labelsAll` | 32775 | 6 | `_labelsRedraw` | — |
| `_labelsChosen` | 32651 | 43 | — | `_labelsPrint` `_labelsRedraw` |
| `_labelsClose` | 32814 | 6 | `_labelsDone` | `_labelsPrint` |
| `_labelsDone` | 32823 | 6 | — | `_labelsClose` `_openLabels` |
| `_labelsFromEntry` | 31416 | 49 | — | `submitMultiEntry` |
| `_labelsFromMovements` | 11891 | 22 | — | `printSelectedLabels` `submitMultiEntry` `submitReassign` |
| `_labelsPintarPapel` | 32787 | 10 | — | `_openLabels` |
| `_labelsPrint` | 32798 | 15 | `_labelHtml` `_labelsChosen` `_labelsClose` `showToast` | — |
| `_labelsRedraw` | 32695 | 79 | `_labelHtml` `_labelsChosen` | `_labelsAll` `_openLabels` |
| `_labelValClass` | 31914 | 7 | — | `_labelHtml` |
| `_leerBase64Crudo` | 8444 | 8 | — | `getBase64` |
| `_letterSort` | 26623 | 7 | — | `renderWarehouseMap` |
| `_levelsCell` | 10450 | 28 | `_escAttr` `_levelsOf` `_lvReasons` | `renderStock` |
| `_levelsOf` | 10419 | 7 | — | `_levelsCell` |
| `_limpiarAvisoAjustes` | 20661 | 4 | — | `switchSettingsTab` |
| `_limpiarFicheroImport` | 19974 | 11 | — | `_onImportFileChange` `_renderImportTab` |
| `_limpiarGuardando` | 24428 | 6 | `dismissToast` | `_marcarGuardando` `_vacDeshacerAhora` `_vacSubmit` `submitMultiEntry` |
| `_limpiarNombre` | 7156 | 4 | — | `_incAplicarLocal` `saveIncomingItem` |
| `_lineaVersion` | 37764 | 5 | — | `_pintarVersionAjustes` `_setAccountIdentity` |
| `_listaNavegador` | 16365 | 10 | — | `_applyStockSuggest` `_checkStockSuggest` `_fueraAplicar` `_fueraOrigenAuto` `_fueraSugerir` `setModalType` |
| `_liveStockSelection` | 10322 | 3 | `_selectedStockRows` | `_moveTypeBarClick` |
| `_llenarFiltroDeEstado` | 9728 | 10 | `_he` | — |
| `_loadAiStatus` | 19429 | 5 | `_drawAiBox` `_h` `_sysLoad` `getAiStatus` `processMovement` | `_aiRemoveKey` `_aiSaveKey` `_aiShowForm` `_renderSystemTab` |
| `_loadBackupStatus` | 19707 | 5 | `_drawBackupBox` `_h` `_sysLoad` `getBackupStatus` `processMovement` | `_backupNow` `_renderSystemTab` `_toggleBackup` |
| `_loadCache` | 34402 | 9 | — | `loadDataFromGoogle` |
| `_loadDailyReport` | 19090 | 5 | `_drawDailyReport` `_h` `_sysLoad` `getDailyReportSettings` `processMovement` | `_renderSystemTab` `_saveDailyReport` |
| `_loadDismissed` | 25387 | 4 | — | `_dismissCfgAdd` `_recomputeCfgDeck` |
| `_loadImportHistory` | 20504 | 7 | `_drawImportHistory` `_h` `listImports` `processMovement` | `_drawImportHistory` |
| `_loadMatList` | 23331 | 17 | `_filterMatList` `_h` `_he` `listMaterials` `processMovement` | `_refrescarAjustesAbiertos` `_renderMaterialsTab` |
| `_loadMoreMovements` | 11728 | 6 | `_repintarSinSaltar` `renderMovements` | `renderMovements` |
| `_loadMoves` | 18649 | 6 | `_h` `_paintMoves` `_sysLoad` `manageMaterial` `processMovement` | `_renderSystemTab` |
| `_loadMovIdStatus` | 19009 | 16 | `_h` `_paintMovIdStatus` `_sysCacheGet` `_sysCachePut` `processMovement` | `_fillMovIds` `_renderSystemTab` |
| `_loadOlderHistoryClicked` | 11628 | 35 | `_btnBusy` `_h` `_repintarSinSaltar` `_rotuloHistorico` `_stripTags` `loadOlderHistory` `processMovement` `renderMovements` `showToast` | `_buscarTambienEnElArchivo` |
| `_loadSettings` | 17630 | 79 | `_drawErrorLog` `_drawPmDirectory` `_errLogFiltroActual` `_filterMatList` `_h` `_pmDirPoner` `_redrawSettingsWhenFree` `_refreshPmDatalist` `_renderSettingsTab` `_settingMsg` `getErrorLog` `getPmDirectory` `getSettings` `listMaterials` `processMovement` | `_locMarkDirty` `_refrescarAjustesAbiertos` `openSettingsModal` |
| `_loadSimDismissed` | 22023 | 4 | — | `_dismissSimGroup` `_renderSimilarGroups` |
| `_loadSpaceUsage` | 19538 | 8 | `_drawSpaceBox` `_h` `_sysLoad` `getSpaceUsage` `processMovement` | `_renderSystemTab` |
| `_loadTrash` | 18612 | 19 | `_h` `_paintTrash` `_sysCacheGet` `_sysCachePut` `manageMaterial` `processMovement` | `_emptyTrash` `_emptyTrashSeguir` `_renderSystemTab` `_restoreMovement` `_trashDrop` |
| `_loadUsersTable` | 33294 | 20 | `_h` `_he` `_renderUsersTable` `_sysCacheGet` `_sysCachePut` `getUsers` `processMovement` | `openUsersModal` |
| `_locacionesHuerfanas` | 21317 | 21 | `_normKey` | `_locAdoptarTodas` `_locBloqueHuerfanas` `renderWarehouseMap` |
| `_locAdoptar` | 21534 | 1 | `_locAdoptarVarias` | `_locBloqueHuerfanas` |
| `_locAdoptarTodas` | 21535 | 1 | `_locAdoptarVarias` `_locacionesHuerfanas` | `_locBloqueHuerfanas` |
| `_locAdoptarVarias` | 21537 | 20 | `_locBloqueHuerfanas` `_locCreate` | `_locAdoptar` `_locAdoptarTodas` |
| `_locBarra` | 21720 | 112 | `_barraMarcados` `_btnBusy` `_h` `_itemsBy` `_locDelete` `_locEntrada` `_locLabelsPrint` `_locMarcadas` `_locMoverA` `_locUsage` `_locWhyKept` `_mergeFailed` `_redrawLocGroups` `_rowLeaveAll` `_showConfirm` `_trasMoverLoc` `loadDataFromGoogle` `mergeLocations` `processMovement` `refreshDropdowns` | `_wireLocMerge` |
| `_locBloqueHuerfanas` | 21490 | 38 | `_escAttr` `_he` `_locAdoptar` `_locAdoptarTodas` `_locacionesHuerfanas` `_normKey` | `_locAdoptarVarias` `_renderLocationsTab` |
| `_locCreate` | 21558 | 57 | `_locMarkDirty` `_locTypesInOrder` `_redrawLocGroups` `showToast` | `_locAdoptarVarias` `_renderLocationsTab` |
| `_locDelete` | 21450 | 17 | `_locEntrada` `_locUsage` `_locWhyKept` `showToast` | `_locBarra` |
| `_locDeleteGroup` | 21633 | 20 | `_locMarkDirty` `_redrawLocGroups` `_showConfirm` | `_renderLocGroup` |
| `_locEntrada` | 21695 | 5 | — | `_locBarra` `_locDelete` `_locMoverA` |
| `_lockById` | 29105 | 5 | — | `_doUnlockMaterial` `unlockMaterialConfirm` |
| `_lockLines` | 9762 | 10 | — | `renderStock` |
| `_locLabelHtml` | 32023 | 10 | `_he` `_locLabelQrTexto` `qrSvg` | `_locSheetHtml` |
| `_locLabelQrTexto` | 32015 | 7 | — | `_locLabelHtml` |
| `_locLabelsPrint` | 32526 | 33 | `_locSheetHtml` `_showConfirm` `showToast` | `_locBarra` |
| `_locMarcadas` | 21690 | 4 | — | `_locBarra` |
| `_locMarkDirty` | 21905 | 60 | `_btnBusy` `_btnLabel` `_h` `_loadSettings` `processMovement` `refreshDropdowns` `renderAll` `saveLocationLayout` `showToast` | `_locCreate` `_locDeleteGroup` `_locRenameGroup` `_locSortGroup` `_trasMoverLoc` `_wireLocDnD` |
| `_locMoverA` | 21836 | 6 | `_locEntrada` | `_locBarra` |
| `_locRenameGroup` | 21616 | 16 | `_locMarkDirty` `_locTypesInOrder` `_redrawLocGroups` `_showPrompt` | `_renderLocGroup` |
| `_locSheetHtml` | 32040 | 10 | `_locLabelHtml` | `_locLabelsPrint` |
| `_locShowNew` | 21468 | 12 | — | `_renderLocationsTab` |
| `_locSortGroup` | 21654 | 14 | `_locMarkDirty` `_locTypesInOrder` `_redrawLocGroups` | `_renderLocGroup` |
| `_locTypesInOrder` | 21215 | 12 | — | `_locCreate` `_locRenameGroup` `_locSortGroup` `_redrawLocGroups` |
| `_locUsage` | 21339 | 27 | — | `_locBarra` `_locDelete` `_redrawLocGroups` |
| `_locWhyKept` | 21370 | 8 | — | `_locBarra` `_locDelete` `_renderLocGroup` |
| `_lvReasons` | 10437 | 12 | `nt` | `_levelsCell` |
| `_marcarAplazable` | 14659 | 10 | `_hayMasEscrituras` | `_acWrite` `_doDeleteMovementRow` |
| `_marcarGuardando` | 24414 | 10 | `_filaFantasma` `_limpiarGuardando` `showToast` | `_cerrarYSeguir` `_vacDeshacerAhora` `_vacSubmit` |
| `_marcarSitioDeFuera` | 26294 | 14 | `_quitarAvisoUbic` | `setModalType` |
| `_markArrivedFromPopup` | 33107 | 26 | `_syncEntryOffer` `openIncomingModal` `showTab` `showToast` | — |
| `_matBarra` | 23405 | 61 | `_barraMarcados` `_btnBusy` `_matCall` `_matCatDe` `_matMarcados` `_showConfirm` `_showPrompt` `showToast` | `_filterMatList` |
| `_matCall` | 23494 | 24 | `_acWrite` `_applyMatChangeLocally` `_h` `_humanErr` `_matItemEls` `_matSetBusy` `_rowLeaveAll` `_settingMsg` `loadDataFromGoogle` `manageMaterial` | `_matBarra` |
| `_matCatDe` | 23400 | 4 | — | `_matBarra` |
| `_matItemEls` | 23562 | 12 | — | `_matCall` |
| `_matLineTpl` | 15595 | 104 | `_canSeeCosts` `_catHelperHtml` `_checkIncomingSuggest` `_checkPriceChange` `_costLabelFor` `_matLineUnitOpts` `_syncCostLabel` `_syncCostZeroHint` `_syncPackCostMath` `addLocRowMat` `removeMatLine` `updateMatLineNameList` | `addMatLine` |
| `_matLineUnitOpts` | 15313 | 10 | — | `_matLineTpl` |
| `_matMarcados` | 23392 | 5 | — | `_matBarra` |
| `_matSetBusy` | 23533 | 22 | `_settingMsg` | `_matCall` |
| `_maybeOfferCfgAdd` | 25304 | 26 | `_anclaDeCampo` `_cfgAddInline` `_cfgKnownValues` `_clearCfgHint` `_clearTypedCfgValue` `_noteTypedCfgValue` | — |
| `_mdyToIso` | 31099 | 4 | — | `buildDocMap` |
| `_mediaPreviewDownload` | 28921 | 9 | — | — |
| `_mediaPreviewOpenTab` | 28917 | 3 | — | — |
| `_medirBarras` | 34561 | 5 | — | `_barraArriba` |
| `_mergedHidden` | 7947 | 22 | `_eraDeLaMisma` | `_colHidden` |
| `_mergeFailed` | 14481 | 9 | `_btnLabel` `_humanErr` `_isBusyError` `showToast` | `_catBarra` `_cfgPickBarra` `_locBarra` `_wireSimilarGroups` |
| `_migratedHidden` | 7983 | 12 | `_colCfg` | `_colHidden` |
| `_mismoValor` | 18132 | 5 | — | `_ofrecerCorregirLaEntrada` |
| `_monItemHtml` | 29404 | 20 | `_escAttr` `_he` | `_monSectionHtml` `_renderMonitor` |
| `_monMarcarEstados` | 29661 | 18 | — | `_monPintarResumen` |
| `_monPintarResumen` | 29600 | 38 | `_alertasDeStock` `_monMarcarEstados` `_qty` | `_monToggleItem` `_renderMonitor` |
| `_monSectionHtml` | 29425 | 5 | `_monItemHtml` `catBadge` | `_renderMonitor` |
| `_monToggleCat` | 29471 | 5 | `_renderMonitor` | — |
| `_monToggleItem` | 29479 | 30 | `_escAttr` `_he` `_monPintarResumen` `nt` | — |
| `_mostrarInvitar` | 33707 | 4 | — | `editUser` `resetUserForm` |
| `_mountRowMode` | 7534 | 1 | `_applyRowMode` | — |
| `_movByRowIdx` | 12170 | 6 | — | `_doDeleteMovementRow` `deleteMovementRow` |
| `_movCanAct` | 11774 | 4 | — | `_updateMovActionBar` `renderMovements` |
| `_moveFormProblem` | 7293 | 121 | `_moveSectionVisible` `_qty` `_readAdjust` | `_updateMoveSubmitState` |
| `_moveModalHasData` | 24493 | 12 | — | `closeMoveModalGuarded` |
| `_moveNameEl` | 28636 | 17 | — | `_focusMoveName` |
| `_moveSectionVisible` | 7288 | 4 | — | `_moveFormProblem` |
| `_moveTypeBarClick` | 28667 | 33 | `_applyMoveMaterial` `_countMoveMaterialLines` `_fillExitLinesFrom` `_focusMoveName` `_liveStockSelection` `_prefillMoveModalMaterial` `_readMoveMaterial` `setModalType` `showToast` | — |
| `_movRowEl` | 35076 | 10 | — | `_doDeleteMovementRow` |
| `_movRowIndexAt` | 18385 | 1 | — | `_spotMovementRows` |
| `_movsMasNuevoPrimero` | 10937 | 23 | — | `renderMovements` |
| `_normKey` | 7165 | 11 | — | `_boneyardDe` `_buscarGemelo` `_checkPriceChange` `_exitLiveNotice` `_findLock` `_locBloqueHuerfanas` `_locacionesHuerfanas` `_preciosDeLaCategoria` `_readAdjust` `_rebuildLocksIndex` `_refreshOpenRackDrawer` `_renderPricesTab` `_reservaImpide` `_reservasActivas` `_reservasDeEstante` `_shortStockFix` `_soleRackFor` `_vacClave` `_vacDestinos` `_vacSubmit` `autoFillExitMatRows` `autoFillExitRows` `checkStock` `openReassignModal` `renderStats` `renderTransferLocPicker` `renderWarehouseMap` `submitMultiExit` `syncExitRackAvail` `validateExitRows` `validateTransferRows` |
| `_noteTypedCfgValue` | 25341 | 13 | `_cfgKey` `_recomputeCfgDeck` | `_maybeOfferCfgAdd` |
| `_nudgeMissing` | 9063 | 7 | — | `_nudgeSetUpNow` `_nudgeSettingsClosed` `_showSetupNudge` |
| `_nudgeQuietFor` | 9074 | 7 | — | `_dismissNudge` `_nudgeSettingsClosed` |
| `_nudgeSettingsClosed` | 9116 | 16 | `_nudgeMissing` `_nudgeQuietFor` `_nudgeStep` `_showSetupNudge` | `closeModal` |
| `_nudgeSetUpNow` | 9109 | 6 | `_nudgeMissing` `openSettingsModal` | `_showSetupNudge` |
| `_nudgeStep` | 9071 | 3 | — | `_nudgeSettingsClosed` |
| `_numMiles` | 20409 | 3 | — | `_commitImport` `_impPintarTabla` |
| `_nvAlArrancar` | 37593 | 13 | `_nvGuardar` `_nvPintarPunto` `_nvVista` `abrirNovedades` | `loadDataFromGoogle` |
| `_nvEnlace` | 37411 | 3 | — | `_nvPintar` |
| `_nvEsDeFabrica` | 37428 | 4 | — | `_nvPintar` |
| `_nvFila` | 37433 | 12 | — | `_nvPintar` |
| `_nvGuardar` | 37386 | 3 | — | `_nvAlArrancar` `abrirNovedades` |
| `_nvHayNovedad` | 37393 | 4 | `_nvVista` | `_nvPintarPunto` |
| `_nvPintar` | 37446 | 116 | `_nvEnlace` `_nvEsDeFabrica` `_nvFila` `cerrarNovedades` | `abrirNovedades` |
| `_nvPintarPunto` | 37398 | 7 | `_nvHayNovedad` | `_nvAlArrancar` `abrirNovedades` `cerrarNovedades` |
| `_nvVista` | 37383 | 3 | — | `_nvAlArrancar` `_nvHayNovedad` |
| `_offerAlsoArrived` | 32879 | 33 | `_alsoArrivedCandidates` `_escAttr` `_he` `_incDateLabel` `_qtyText` | `submitMultiEntry` |
| `_offerSetupIfUnconfigured` | 8524 | 11 | `getSetupState` `wizStart` | `loadDataFromGoogle` |
| `_ofrecerCorregirLaEntrada` | 18161 | 69 | `_entradasDeLaEntrega` `_mismoValor` `_propagarALaEntrada` `_showConfirm` `_valorLegible` `showToast` | `saveIncomingItem` |
| `_onImportFileChange` | 19986 | 30 | `_limpiarFicheroImport` `_parseImportSheet` `_proPitch` `_readFileAsBase64` | `_renderImportTab` |
| `_onIncFileChange` | 30795 | 14 | `_escAttr` `_he` | — |
| `_onReportIssuePhotos` | 9418 | 12 | `_renderReportIssuePreview` `getBase64` `showToast` | — |
| `_onShieldKeydown` | 24225 | 10 | `_topOpenOverlay` | `_initModalShield` |
| `_openLabels` | 32560 | 88 | `_he` `_labelsDone` `_labelsPintarPapel` `_labelsRedraw` `_qtyText` | `printSelectedLabels` `submitMultiEntry` `submitReassign` |
| `_openSystemActivity` | 18050 | 9 | `openSettingsModal` `showToast` | `_paintDeck` |
| `_ordenarCatalogos` | 7210 | 10 | — | `_applyData` |
| `_origProjDeducido` | 14810 | 16 | — | — |
| `_origProjMostrar` | 13111 | 23 | — | `_boneyardSync` `setModalType` |
| `_overdueThisWeek` | 31286 | 9 | `_incStillPending` `_weekBounds` | `openWeekSchedule` `showMorningPopup` |
| `_ownsLabelKey` | 8024 | 3 | — | `finishColEdit` `resetColEdit` |
| `_packAsk` | 15436 | 63 | `_escAttr` `_he` `_packSave` | `_syncPackNote` |
| `_packFactor` | 15351 | 13 | `_isPackUnit` `_packKeyJs` | `_entryUnitCost` `_packsPanelAdd` `_syncCostLabel` `_syncPackCostMath` `_syncPackNote` |
| `_packKeyJs` | 15345 | 3 | — | `_packFactor` `_packSave` `_packsPanelAdd` `_packsPanelDelete` `_packsPanelEdit` |
| `_packSave` | 15500 | 32 | `_h` `_packKeyJs` `_syncCostLabel` `processMovement` `saveMaterialPack` | `_packAsk` |
| `_packsPanelAdd` | 23171 | 95 | `_btnBusy` `_btnReset` `_escAttr` `_h` `_he` `_packFactor` `_packKeyJs` `_renderPacksPanel` `processMovement` `saveMaterialPack` | `_renderPacksPanel` |
| `_packsPanelDelete` | 23297 | 26 | `_btnBusy` `_btnDone` `_h` `_packKeyJs` `_renderPacksPanel` `_showConfirm` `deleteMaterialPack` `processMovement` | `_renderPacksPanel` |
| `_packsPanelEdit` | 23267 | 29 | `_h` `_packKeyJs` `_renderPacksPanel` `_showPrompt` `processMovement` `saveMaterialPack` | `_renderPacksPanel` |
| `_packsPanelRows` | 23066 | 19 | — | `_renderPacksPanel` |
| `_paintDeck` | 25526 | 143 | `_cfgAddAll` `_cfgCardAction` `_dismissSysCard` `_openSystemActivity` `_todoDo` `_todoDrop` | `_renderCfgDeck` `_renderSysDeck` `_renderTodoDeck` |
| `_paintMoves` | 18656 | 23 | `_he` `_vacDeshacer` | `_loadMoves` `_vacDeshacerAhora` |
| `_paintMovIdStatus` | 19026 | 14 | `_fillMovIds` | `_loadMovIdStatus` |
| `_paintTrash` | 18680 | 95 | `_emptyTrash` `_escAttr` `_fmtWhen` `_he` `_restoreMovement` `_userInlineHtml` | `_loadTrash` `_trashDrop` |
| `_parseDocLinksList` | 24511 | 12 | — | `openAttachModal` |
| `_parseImportSheet` | 20017 | 25 | `_h` `_he` `_importSheetPickerHtml` `_renderImportPreview` `_wireImportSheetPicker` `parseImportFile` `processMovement` | `_onImportFileChange` `_wireImportSheetPicker` |
| `_personFollow` | 23919 | 8 | `_floatPlace` `_personHide` | — |
| `_personHide` | 23902 | 5 | — | `_personFollow` `_personSoftHide` |
| `_personLabel` | 8349 | 3 | `_personName` | `renderProjectView` |
| `_personName` | 8341 | 5 | — | `_personLabel` `_personShow` `_userCellHtml` `_userInlineHtml` |
| `_personNode` | 23835 | 12 | `_personSoftHide` | `_personShow` |
| `_personShow` | 23848 | 46 | `_escAttr` `_floatPlace` `_he` `_personName` `_personNode` | — |
| `_personSoftHide` | 23897 | 4 | `_personHide` | `_personNode` |
| `_pickFileForAI` | 33156 | 14 | — | `aiExtractFromIncoming` `aiExtractFromModal` |
| `_pintarGuardado` | 9578 | 17 | `renderMovements` | `submitMultiEntry` `submitMultiExit` `submitReassign` |
| `_pintarSiCambia` | 11714 | 6 | — | `openRackDrawer` `renderMovements` `renderWarehouseMap` |
| `_pintarVersionAjustes` | 37770 | 4 | `_lineaVersion` | `_setAccountIdentity` `openSettingsModal` |
| `_plegarCamposSinUso` | 13484 | 37 | `_camposMas` `_camposSinUso` | `_abrirCamposMas` `setModalType` |
| `_plegarConfundibles` | 14028 | 5 | — | `_buscarGemelo` |
| `_pmDirAdd` | 22543 | 13 | `_h` `_renderPmDirectoryTab` `_stripTags` `managePmDirectory` `processMovement` `showToast` | `_drawPmDirectory` |
| `_pmDirBarra` | 22523 | 19 | `_barraMarcados` `_pmDirDelete` `_pmDirMarcados` | `_drawPmDirectory` |
| `_pmDirDelete` | 22564 | 41 | `_h` `_itemsBy` `_renderPmDirectoryTab` `_rowLeaveAll` `_showConfirm` `_stripTags` `managePmDirectory` `processMovement` `showToast` | `_pmDirBarra` |
| `_pmDirMarcados` | 22517 | 5 | — | `_pmDirBarra` |
| `_pmDirPoner` | 22465 | 3 | — | `_initMultiMatSection` `_loadSettings` `_renderPmDirectoryTab` |
| `_ponerEquis` | 36628 | 49 | `_equisAncho` | `_equisTrasPintar` `applyRoleUI` |
| `_ponerUbicacion` | 14263 | 22 | `_esCampoDeUbicacion` `showToast` | `_ubicacionDesconocida` |
| `_positionSuggestBox` | 16785 | 14 | — | `_checkExitMatSuggest` `_checkIncomingSuggest` `_checkStockSuggest` `_fueraSugerir` |
| `_precioCambio` | 22974 | 11 | — | `_preciosFiltrar` |
| `_preciosCambiarCat` | 22841 | 4 | `_preciosPintarCuerpo` | `_renderPricesTab` |
| `_preciosDeLaCategoria` | 22849 | 28 | `_normKey` | `_preciosFiltrar` `_preciosPintarCuerpo` |
| `_preciosFiltrar` | 22920 | 48 | `_escAttr` `_guardarPrecio` `_he` `_precioCambio` `_preciosDeLaCategoria` | `_guardarPrecio` `_preciosPintarCuerpo` |
| `_preciosPintarCuerpo` | 22878 | 41 | `_he` `_preciosDeLaCategoria` `_preciosFiltrar` | `_guardarPrecio` `_preciosCambiarCat` `_renderPricesTab` |
| `_prefillMoveModalMaterial` | 28701 | 53 | `_syncAdjustCount` `addTransferRow` `checkStock` `renderTransferLocPicker` `syncExitMatTotal` `syncExitRackAvail` `updateExitMatNameList` `validateTransferRows` | `_escHacer` `_moveTypeBarClick` `_rdwMoveFromDrawer` |
| `_primeraUbicacionMala` | 13957 | 11 | `_esCampoDeUbicacion` `_ubicacionNoExiste` | `submitMultiEntry` |
| `_primerGemelo` | 14061 | 16 | `_buscarGemelo` | `submitMultiEntry` |
| `_privDeliver` | 10819 | 9 | `_privLater` | `_privPump` |
| `_privImgTag` | 10854 | 13 | `_fetchPrivateFile` `_he` | `_incRowHtml` `_renderAttachExistingDocs` `openIncomingModal` `renderDocLinks` `renderStock` |
| `_privLater` | 10768 | 1 | — | `_fetchPrivateFile` `_privDeliver` |
| `_privPump` | 10770 | 48 | `_fetchPrivateFile` `_privDeliver` `getPrivateFileData` `getPrivateFileThumbnail` | `_fetchPrivateFile` |
| `_progEnd` | 35457 | 8 | `_progFinish` | `_commitImport` `_emptyTrash` `_emptyTrashSeguir` `_handleRackPhotoFileChange` `_quitarFotoDeEstante` `_tandaPaso` `_undoImport` |
| `_progFinBorrado` | 35380 | 6 | — | `_borrarEnTanda` `_progStart` |
| `_progFinDesactivados` | 35400 | 6 | — | `toggleSelectedUsers` |
| `_progFinish` | 35554 | 27 | `_progPararQuitar` | `_progEnd` `_progStep` `_tandaPaso` |
| `_progFinListas` | 35394 | 5 | — | `_cfgAddAll` `_cfgCardAction` |
| `_progFinLlegadas` | 35414 | 6 | — | `_alsoArrivedSave` |
| `_progFinReactivados` | 35407 | 6 | — | `toggleSelectedUsers` |
| `_progFinRestaurado` | 35387 | 6 | — | `_restoreMovement` |
| `_progHide` | 35468 | 11 | `_progPararQuitar` | — |
| `_progPaint` | 35540 | 13 | — | `_progStart` `_progStep` `_progStepN` |
| `_progPararOfrecer` | 35516 | 15 | — | `_borrarEnTanda` |
| `_progPararQuitar` | 35532 | 7 | — | `_progFinish` `_progHide` `_tandaPaso` |
| `_progStart` | 35429 | 16 | `_progFinBorrado` `_progPaint` | `_alsoArrivedSave` `_borrarEnTanda` `_cfgAddAll` `_cfgCardAction` `_commitImport` `_emptyTrash` `_handleRackPhotoFileChange` `_quitarFotoDeEstante` `_restoreMovement` `_undoImport` `deleteMovementRow` `deleteSelectedMovements` `toggleSelectedUsers` |
| `_progStep` | 35480 | 6 | `_progFinish` `_progPaint` | `_acWrite` `_cfgAddAll` `_cfgCardAction` `_doDeleteMovementRow` |
| `_progStepN` | 35493 | 5 | `_progPaint` | `_tandaPaso` |
| `_promptCancel` | 37909 | 4 | — | `_promptOk` |
| `_promptOk` | 37900 | 8 | `_promptCancel` | — |
| `_propagarALaEntrada` | 18242 | 30 | `_aplicarStockDelServidor` `_h` `_stripTags` `_terminarPropagacion` `modifyMovement` `processMovement` `showToast` | `_ofrecerCorregirLaEntrada` |
| `_proPitch` | 36427 | 26 | `_proToast` `_proUrl` | `_basicApagarZona` `_basicCandado` `_basicPestanaFuera` `_onImportFileChange` `openLockModal` |
| `_proToast` | 36553 | 50 | `_he` `_proToastContar` `_proToastIrse` `_proUrl` | `_proPitch` |
| `_proToastContar` | 36548 | 4 | `_proToastIrse` | `_proToast` |
| `_proToastIrse` | 36541 | 6 | — | `_proToast` `_proToastContar` |
| `_proUrl` | 36478 | 3 | — | `_proPitch` `_proToast` |
| `_pulseFail` | 38328 | 3 | `setConnStatus` | `_pulseOnce` |
| `_pulseInterval` | 38242 | 4 | — | `_pulseSchedule` |
| `_pulseOk` | 38285 | 39 | `loadDataFromGoogle` `renderActiveUsers` `setConnStatus` | `_pulseOnce` |
| `_pulseOnce` | 38247 | 35 | `_pulseFail` `_pulseOk` `heartbeat` `pulse` | `_pulseSchedule` |
| `_pulseSchedule` | 38347 | 8 | `_pulseInterval` `_pulseOnce` `pulse` | — |
| `_qty` | 31130 | 4 | — | `_exitLiveNotice` `_impFilaCon` `_monPintarResumen` `_moveFormProblem` `_shortStockFix` `_vacElegidas` `addTransferRowFromChip` `saveMonitorSettings` `submitMultiEntry` `submitMultiExit` `syncExitMatTotal` `syncExitRackAvail` `syncMatLineQty` `updateExitTotal` `updateLocTotal` `updateMultiExitTotal` `updateMultiMatTotal` `updateNotifyPreview` `validateExitRows` `validateTransferRows` |
| `_qtyText` | 31140 | 4 | — | `_exitLiveNotice` `_incDupFilas` `_labelHtml` `_offerAlsoArrived` `_openLabels` `_renderTodoDeck` `_reservasTiraHtml` `_syncCfgBell` `syncExitMatTotal` `syncMatLineQty` `updateExitTotal` `updateLocTotal` `updateMultiExitTotal` `updateMultiMatTotal` `updateNotifyPreview` |
| `_quienGuardar` | 36695 | 25 | `_setAccountIdentity` `closeModal` `saveBasicIdentity` `showToast` | — |
| `_quienPreguntar` | 36686 | 4 | — | `_applyData` |
| `_quienSaltar` | 36691 | 3 | `closeModal` | — |
| `_quitarAvisoUbic` | 26321 | 4 | `_anclaDeCampo` | `_avisarUbicacion` `_marcarSitioDeFuera` |
| `_quitarFotoDeEstante` | 29002 | 34 | `_h` `_progEnd` `_progStart` `_showConfirm` `_stripTags` `deleteRackPhoto` `processMovement` `renderStock` `renderWarehouseMap` `showToast` | — |
| `_quitarMovimientosPorId` | 12160 | 9 | `renderAll` | `_tandaPaso` |
| `_raSyncDesde` | 28321 | 29 | — | `openReassignModal` |
| `_rdwBoton` | 27097 | 12 | `_escAttr` | `openRackDrawer` |
| `_rdwMoveFromDrawer` | 28446 | 23 | `_findLock` `_prefillMoveModalMaterial` `_resvImpideDialogo` `_syncMoveTypeBarForRdw` `closeRackDrawer` `openMoveModal` | — |
| `_rdwReassignFromDrawer` | 27350 | 13 | `_findLock` `_resvImpideDialogo` `closeRackDrawer` `openReassignModal` | — |
| `_rdwTitle` | 27294 | 8 | — | `_rdwTitleRack` `_toggleRdwActions` `openRackDrawer` |
| `_rdwTitleRack` | 27303 | 3 | `_rdwTitle` | `_toggleRdwActions` |
| `_reabrirConLoEscrito` | 24446 | 7 | `_flashModalHeader` `_setModalBusy` | `submitMultiEntry` |
| `_readAdjust` | 13575 | 34 | `_normKey` | `_moveFormProblem` `_syncAdjustCount` `_syncMoveMatTotal` |
| `_readFileAsBase64` | 33145 | 10 | — | `_onImportFileChange` `aiExtractFromIncoming` `aiExtractFromModal` `saveIncomingItem` |
| `_readMoveMaterial` | 28517 | 34 | — | `_moveTypeBarClick` |
| `_rebuildLocksIndex` | 7047 | 6 | `_normKey` | `_aplicarCandados` `_applyData` `_doUnlockMaterial` `submitLockMaterial` |
| `_rebuildStockNow` | 17728 | 17 | `_btnBusy` `_btnLabel` `_h` `_stripTags` `loadDataFromGoogle` `processMovement` `showToast` | `_renderSystemTab` |
| `_recomputeCfgDeck` | 25397 | 47 | `_cfgKey` `_cfgKnownValues` `_loadDismissed` `_renderCfgDeck` | `_cfgAddAll` `_cfgCardAction` `_clearTypedCfgValue` `_noteTypedCfgValue` `refreshDropdowns` |
| `_redrawLocGroups` | 21669 | 10 | `_locTypesInOrder` `_locUsage` `_renderLocGroup` `_wireLocDnD` `_wireLocMerge` | `_locBarra` `_locCreate` `_locDeleteGroup` `_locRenameGroup` `_locSortGroup` `_renderLocationsTab` `_trasMoverLoc` `_wireLocDnD` |
| `_redrawSettingsWhenFree` | 17466 | 12 | `_repintarAjustesSinSaltar` `_settingsFocusInPanel` | `_loadSettings` `_refrescarAjustesAbiertos` |
| `_refrescarAjustesAbiertos` | 17568 | 61 | `_ajustesAbiertos` `_firmaDeAjustes` `_hayMasEscrituras` `_loadMatList` `_loadSettings` `_redrawSettingsWhenFree` | `renderAll` |
| `_refrescarErrorLog` | 22258 | 20 | `_drawErrorLog` `_errLogFiltroActual` `_errorLogFilasNuevas` `_errorLogMeterArriba` `_h` `_he` `getErrorLog` `processMovement` | `_drawErrorLog` `_renderErrorLogTab` |
| `_refreshCatHelpers` | 7277 | 6 | — | `closeModal` `refreshCategoryDropdowns` |
| `_refreshMorningPopup` | 32984 | 35 | `_isoDate` `_thisWeeksDeliveries` `showMorningPopup` | `renderAll` |
| `_refreshOpenExitForm` | 16287 | 10 | `_exitLiveNotice` `syncExitMatTotal` `syncExitRackAvail` | `loadDataFromGoogle` |
| `_refreshOpenRackDrawer` | 34462 | 23 | `_buildRackMap` `_normKey` `closeRackDrawer` `openRackDrawer` `showToast` | `_applyData` |
| `_refreshPmDatalist` | 17713 | 5 | `_he` | `_initMultiMatSection` `_loadSettings` |
| `_refreshSimHeader` | 22101 | 9 | — | `_wireSimilarGroups` |
| `_releaseMediaPreviewBlob` | 28931 | 3 | — | `closeMediaPreview` `openMediaPreview` |
| `_reloadWhenIdle` | 14574 | 15 | `loadDataFromGoogle` | `_alsoArrivedSave` `_cierreDeTanda` `_doDeleteMovementRow` `_dqApply` `_restoreMovement` `_submitAttachmentYa` `_terminarPropagacion` `saveIncomingItem` `submitMultiEntry` `submitMultiExit` `submitReassign` |
| `_removeReportIssuePhoto` | 9442 | 4 | `_renderReportIssuePreview` | `_renderReportIssuePreview` |
| `_renderAttachExistingDocs` | 24524 | 28 | `_he` `_privImgTag` `_toggleAttachRemove` `extractDriveId` | `_toggleAttachRemove` `openAttachModal` |
| `_renderCategoriesTab` | 21076 | 37 | `_catBarra` `_cfgAdd` `_escAttr` `_he` `nt` | `_renderSettingsTab` |
| `_renderCfgDeck` | 25670 | 55 | `_cfgKey` `_cfgKnownValues` `_cfgScheduleDim` `_cfgWake` `_he` `_paintDeck` `_syncCfgBell` | `_recomputeCfgDeck` `_unqueueCfgAdd` |
| `_renderCompanyTab` | 17911 | 61 | `_coClearLogo` `_coCurrentLogoUrl` `_coLogoBoxHtml` `_coLogoPick` `_coUndoLogo` `_escAttr` `_infoIc` `_saveCompanyProfile` `_vigilarGuardar` | `_coClearLogo` `_coLogoPick` `_coUndoLogo` `_renderSettingsTab` `_saveCompanyProfile` |
| `_renderEmailDrafts` | 30943 | 30 | `_eiSave` `_eiSkip` `_eiSyncMode` `_escAttr` `_he` | `runEmailImport` |
| `_renderErrorLogTab` | 22241 | 12 | `_drawErrorLog` `_refrescarErrorLog` | `_renderSettingsTab` |
| `_renderImportPreview` | 20137 | 27 | `_impCabecera` `_impPintarTabla` `_wireImportSheetPicker` | `_parseImportSheet` |
| `_renderImportTab` | 19876 | 78 | `_downloadImportTemplate` `_drawImportHistory` `_limpiarFicheroImport` `_onImportFileChange` | `_renderSettingsTab` |
| `_renderLocationsTab` | 21228 | 51 | `_locBloqueHuerfanas` `_locCreate` `_locShowNew` `_redrawLocGroups` | `_renderSettingsTab` |
| `_renderLocGroup` | 21379 | 59 | `_escAttr` `_he` `_locDeleteGroup` `_locRenameGroup` `_locSortGroup` `_locWhyKept` `_reservasDeEstante` | `_redrawLocGroups` |
| `_renderMaterialsTab` | 23035 | 16 | `_filterMatList` `_loadMatList` `_renderPacksPanel` | `_renderSettingsTab` |
| `_renderMonitor` | 29431 | 39 | `_escAttr` `_he` `_monItemHtml` `_monPintarResumen` `_monSectionHtml` `_shrinkMonitorNames` `nt` | `_monToggleCat` `monitorSelectAll` `openMonitorModal` |
| `_renderPacksPanel` | 23086 | 64 | `_he` `_packsPanelAdd` `_packsPanelDelete` `_packsPanelEdit` `_packsPanelRows` `catBadge` | `_packsPanelAdd` `_packsPanelDelete` `_packsPanelEdit` `_renderMaterialsTab` |
| `_renderPermissionsTab` | 17791 | 70 | `_escAttr` `_he` `_infoIc` `_savePermSwitch` `_saveWarehouseRoleLabel` `_vigilarGuardar` | `_renderSettingsTab` `_saveWarehouseRoleLabel` |
| `_renderPmDirectoryTab` | 22469 | 9 | `_drawPmDirectory` `_h` `_he` `_pmDirPoner` `getPmDirectory` `processMovement` | `_pmDirAdd` `_pmDirDelete` `_renderSettingsTab` |
| `_renderPricesTab` | 22809 | 31 | `_canSeeCosts` `_escAttr` `_he` `_normKey` `_preciosCambiarCat` `_preciosPintarCuerpo` | `_renderSettingsTab` |
| `_renderReportIssuePreview` | 9431 | 10 | `_escAttr` `_removeReportIssuePhoto` | `_onReportIssuePhotos` `_removeReportIssuePhoto` `openReportIssueModal` |
| `_renderSettingsTab` | 20700 | 85 | `_basicApagarAjuste` `_cfgAdd` `_cfgPickWire` `_equisTrasPintar` `_firmaDeAjustes` `_he` `_renderCategoriesTab` `_renderCompanyTab` `_renderErrorLogTab` `_renderImportTab` `_renderLocationsTab` `_renderMaterialsTab` `_renderPermissionsTab` `_renderPmDirectoryTab` `_renderPricesTab` `_renderSimilarGroups` `_renderSystemTab` `_syncSettingsTabButtons` `_wireSimilarGroups` | `_applyCfgChangeLocally` `_loadSettings` `_repintarAjustesSinSaltar` `openSettingsModal` `switchSettingsTab` |
| `_renderSimilarGroups` | 22034 | 62 | `_cfgSimilar` `_he` `_loadSimDismissed` `_simGroupKey` | `_renderSettingsTab` |
| `_renderSysDeck` | 34884 | 42 | `_cfgScheduleDim` `_cfgWake` `_fmtWhen` `_he` `_paintDeck` `_syncCfgBell` | `_announceSystemActivity` `_dismissSysCard` |
| `_renderSystemTab` | 18387 | 220 | `_applySysActSpot` `_basicApagarSecciones` `_drawDataCheck` `_fmtWhen` `_he` `_infoIc` `_loadAiStatus` `_loadBackupStatus` `_loadDailyReport` `_loadMovIdStatus` `_loadMoves` `_loadSpaceUsage` `_loadTrash` `_rebuildStockNow` `_runDataCheck` `_saveArchiveCutoff` `_sysActId` `_sysActRefHtml` `_sysCajaInicial` `_sysCargarSiAbierta` | `_renderSettingsTab` |
| `_renderTodoDeck` | 34854 | 29 | `_cfgScheduleDim` `_cfgWake` `_fmtWhen` `_he` `_paintDeck` `_qtyText` `_syncCfgBell` `_todoLoad` | `_announceSystemActivity` `_todoAdd` `_todoDo` `_todoDrop` |
| `_renderUsersTable` | 33430 | 50 | `_escAttr` `_he` `_roleBadge` `_syncUsrSelectAll` `_updateUsrActionBar` `toggleUsrSelect` | `_guardarUsuario_` `_loadUsersTable` `deleteUserPermanently` `toggleSelectedUsers` |
| `_repintarAjustesSinSaltar` | 17556 | 11 | `_renderSettingsTab` | `_redrawSettingsWhenFree` |
| `_repintarCajonSiProcede` | 27151 | 6 | `openRackDrawer` | `_doUnlockMany` `_repintarTrasReserva` `submitLockMaterial` |
| `_repintarSinSaltar` | 11721 | 6 | — | `_loadMoreMovements` `_loadOlderHistoryClicked` |
| `_repintarTrasReserva` | 29153 | 11 | `_repintarCajonSiProcede` `openMoveContents` `renderStock` `renderWarehouseMap` | `_doUnlockMaterial` |
| `_reportClientError` | 6964 | 10 | `_h` `_isForeignError` `logClientError` `processMovement` | — |
| `_reservaImpide` | 14355 | 22 | `_normKey` `_resvImpideDialogo` `_stripTags` `showToast` | `_errorConocido` |
| `_reservasActivas` | 7074 | 49 | `_normKey` | `_reservasDeEstante` `_reservasResumen` `releaseEmptyReservationsConfirm` |
| `_reservasDeEstante` | 7139 | 4 | `_normKey` `_reservasActivas` | `_renderLocGroup` |
| `_reservasResumen` | 7126 | 10 | `_reservasActivas` | `_reservasTiraHtml` `renderStats` |
| `_reservasTiraHtml` | 26873 | 96 | `_escAttr` `_he` `_qtyText` `_reservasResumen` `_resvFit` | `renderWarehouseMap` |
| `_resizeLogoFile` | 8731 | 23 | `showToast` | `_coLogoPick` `_wizLogoPick` |
| `_restoreMovement` | 18875 | 64 | `_acWrite` `_btnBusy` `_btnReset` `_h` `_humanErr` `_loadTrash` `_progFinRestaurado` `_progStart` `_reloadWhenIdle` `_sysCacheDrop` `_trashDrop` `manageMaterial` `renderAll` `showToast` | `_paintTrash` |
| `_restoreTab` | 9852 | 11 | `showTab` | `loadDataFromGoogle` |
| `_resvFit` | 26862 | 8 | — | `_reservasTiraHtml` |
| `_resvImpideDialogo` | 27115 | 23 | `_showConfirm` `unlockMaterialConfirm` | `_rdwMoveFromDrawer` `_rdwReassignFromDrawer` `_reservaImpide` |
| `_roleBadge` | 33315 | 4 | `_displayRole` `_he` | `_renderUsersTable` |
| `_rotuloHistorico` | 11612 | 8 | `_btnLabel` | `_loadOlderHistoryClicked` `_spotMovementRows` |
| `_rotulosDeBarra` | 12502 | 27 | — | `drawInventoryCharts` |
| `_rowLeave` | 35016 | 20 | — | `_doDeleteMovementRow` `_rowLeaveAll` `_trashDrop` `_wireSimilarGroups` |
| `_rowLeaveAll` | 35044 | 8 | `_rowLeave` | `_cfgCall` `_cfgPickBarra` `_emptyTrash` `_locBarra` `_matCall` `_pmDirDelete` |
| `_rowModeBarHtml` | 7488 | 12 | `_he` `_rowModeHint` `setRowMode` | — |
| `_rowModeHint` | 7501 | 5 | — | `_applyRowMode` `_rowModeBarHtml` |
| `_runDataCheck` | 19218 | 17 | `_btnBusy` `_btnReset` `_drawDataCheck` `_h` `_humanErr` `processMovement` `runDataQualityScan` `showToast` | `_drawDataCheck` `_renderSystemTab` |
| `_safeOn` | 35899 | 9 | — | — |
| `_saveArchiveCutoff` | 17719 | 8 | `_h` `_stripTags` `processMovement` `showToast` `updateConfig` | `_renderSystemTab` |
| `_saveCache` | 34396 | 5 | — | `loadDataFromGoogle` |
| `_saveColView` | 7996 | 7 | `_colCfg` | `_wireColEdit` `resetColEdit` |
| `_saveCompanyProfile` | 17986 | 40 | `_btnBusy` `_btnLabel` `_h` `_renderCompanyTab` `_settingMsg` `applyCompanyBranding` `processMovement` `saveCompanyProfile` | `_renderCompanyTab` |
| `_saveDailyReport` | 19152 | 32 | `_btnBusy` `_btnDone` `_drawDailyReport` `_h` `_loadDailyReport` `_sysRemember` `processMovement` `saveDailyReportSettings` `showToast` | `_drawDailyReport` |
| `_savePermSwitch` | 17890 | 20 | `_h` `processMovement` `setRolePerms` `showToast` | `_renderPermissionsTab` |
| `_saveWarehouseRoleLabel` | 17862 | 27 | `_applyWarehouseRoleLabel` `_btnBusy` `_btnDone` `_h` `_renderPermissionsTab` `_setAccountIdentity` `processMovement` `setWarehouseRoleLabel` `showToast` | `_renderPermissionsTab` |
| `_selectedMovements` | 11840 | 5 | — | `_updateMovActionBar` `deleteSelectedMovements` `editSelectedMovement` `printSelectedLabels` |
| `_selectedStockRows` | 10174 | 9 | — | `_liveStockSelection` `_updateStockSelectBar` `exitSelectedStock` |
| `_selectedUsers` | 33331 | 5 | `_usrPickable` | `_updateUsrActionBar` `deleteSelectedUser` `editSelectedUser` `toggleSelectedUsers` |
| `_sendDailyReportNow` | 19185 | 16 | `_btnBusy` `_btnDone` `_h` `processMovement` `sendDailyReportNow` `showToast` | `_drawDailyReport` |
| `_setAccountIdentity` | 37693 | 59 | `_avatarColor` `_displayRole` `_he` `_initialsFor` `_lineaVersion` `_pintarVersionAjustes` | `_quienGuardar` `_saveWarehouseRoleLabel` `applyRoleUI` `loadDataFromGoogle` |
| `_setColBarMode` | 8192 | 19 | `_colBarEl` | `finishColEdit` `toggleColEdit` |
| `_setDarkUI` | 35735 | 6 | — | `toggleDarkMode` |
| `_setFavicon` | 9262 | 4 | — | `applyCompanyBranding` |
| `_setModalBusy` | 6983 | 28 | — | `_busyRetry` `_reabrirConLoEscrito` `_submitAttachmentYa` `saveEditMov` `submitMultiEntry` `submitMultiExit` `submitReassign` |
| `_settingMsg` | 24013 | 11 | — | `_cfgCall` `_loadSettings` `_matCall` `_matSetBusy` `_saveCompanyProfile` |
| `_settingsFocusInPanel` | 17459 | 6 | — | `_redrawSettingsWhenFree` |
| `_settingsTabVisible` | 17418 | 5 | — | `_filterSettingsSidebar` |
| `_shieldObserve` | 24171 | 6 | `_shieldOverlays` | `_initModalShield` `_syncModalShield` |
| `_shieldOverlays` | 24133 | 3 | — | `_shieldObserve` `_topOpenOverlay` |
| `_shortStockFix` | 14378 | 92 | `_normKey` `_qty` `_shortStockInfo` `renderAll` `showToast` `syncExitMatTotal` `syncExitRackAvail` | `_errorConocido` |
| `_shortStockInfo` | 13869 | 7 | — | `_shortStockFix` |
| `_showAccessDeniedScreen` | 34055 | 37 | `_accountSwitcherHtml` `_enterGatedScreen` `_he` | `loadDataFromGoogle` |
| `_showConfirm` | 37806 | 46 | — | `_aiRemoveKey` `_catBarra` `_categoriaDesconocida` `_cfgAddAll` `_cfgPickBarra` `_clearErrorLog` `_emptyTrash` `_escAbrir` `_fillMovIds` `_gemeloConfundible` `_locBarra` `_locDeleteGroup` `_locLabelsPrint` `_matBarra` `_ofrecerCorregirLaEntrada` `_packsPanelDelete` `_pmDirDelete` `_quitarFotoDeEstante` `_resvImpideDialogo` `_ubicacionDesconocida` `_undoImport` `_vacDeshacer` `_wireSimilarGroups` `closeMoveModalGuarded` `deleteIncomingItem` `deleteMovementRow` `deleteSelectedMovements` `deleteUserPermanently` `exitSelectedStock` `releaseEmptyReservationsConfirm` `resetColEdit` `saveUser` `submitAttachment` `submitMultiEntry` `submitMultiExit` `toggleSelectedUsers` `unlockMaterialConfirm` |
| `_showGoogleSignIn` | 33876 | 50 | `_accountSwitcherHtml` `_enterGatedScreen` `_he` `_startGoogleLogin` | `loadDataFromGoogle` |
| `_showMovementRows` | 18298 | 11 | `_spotMovementRows` `closeModal` `renderMovements` `showTab` | `_sysActRefHtml` `_verLaEntradaDeLaEntrega` |
| `_showPrompt` | 37868 | 31 | `_he` | `_locRenameGroup` `_matBarra` `_packsPanelEdit` |
| `_showSetupNudge` | 9082 | 24 | `_dismissNudge` `_he` `_nudgeMissing` `_nudgeSetUpNow` | `_nudgeSettingsClosed` `loadDataFromGoogle` |
| `_showSplashReload` | 35820 | 13 | — | — |
| `_shrinkMonitorNames` | 29538 | 12 | — | `_renderMonitor` `openMonitorModal` |
| `_signOut` | 34046 | 8 | `loadDataFromGoogle` | — |
| `_simGroupKey` | 22020 | 3 | `_cfgNorm` | `_dismissSimGroup` `_renderSimilarGroups` |
| `_sincronizarBotonFiltros` | 10978 | 23 | — | `renderMovements` |
| `_sincronizarTarjetas` | 11026 | 7 | `_enModoTarjeta` | `_sincronizarTarjetasMov` `_wireTarjetas` `renderStock` |
| `_sincronizarTarjetasMov` | 11022 | 3 | `_sincronizarTarjetas` | `renderMovements` |
| `_soleRackFor` | 28556 | 7 | `_normKey` `nt` | `_applyMoveMaterial` |
| `_spotMovementRows` | 18322 | 59 | `_btnBusy` `_h` `_movRowIndexAt` `_rotuloHistorico` `_spotMs` `loadOlderHistory` `processMovement` `renderMovements` `showToast` | `_showMovementRows` |
| `_spotMs` | 18318 | 3 | — | `_spotMovementRows` |
| `_startGoogleLogin` | 33939 | 106 | `_idDeDespliegue` `pollLogin` | `_showGoogleSignIn` |
| `_statLabel` | 23648 | 3 | `_infoIc` | `renderProjectView` `renderStats` |
| `_stockLocks` | 9746 | 10 | `_findLock` | `renderStock` |
| `_stockMatchesFor` | 15840 | 10 | `nt` | `_checkIncomingSuggest` |
| `_stockState` | 9713 | 7 | — | `renderStock` `stockBadge` |
| `_stripTags` | 13878 | 9 | — | `_doDeleteIncomingItem` `_doDeleteMovementRow` `_doUnlockMany` `_doUnlockMaterial` `_guardarPrecio` `_handleRackPhotoFileChange` `_humanErr` `_loadOlderHistoryClicked` `_pmDirAdd` `_pmDirDelete` `_propagarALaEntrada` `_quitarFotoDeEstante` `_rebuildStockNow` `_reservaImpide` `_saveArchiveCutoff` `_tandaPaso` `_vacPorque` `_vacSubmit` `saveIncomingItem` `saveMonitorSettings` `submitLockMaterial` `submitMultiEntry` `submitMultiExit` `submitReassign` |
| `_submitAttachmentYa` | 24066 | 53 | `_btnBusy` `_btnDone` `_btnReset` `_h` `_reloadWhenIdle` `_setModalBusy` `closeModal` `processMovement` `renderAll` `showToast` | `submitAttachment` |
| `_suggestedDocName` | 24575 | 10 | — | `addDocGroup` |
| `_syncAdjustCount` | 13610 | 35 | `_readAdjust` `_syncMoveMatTotal` | `_applyMoveMaterial` `_prefillMoveModalMaterial` `setModalType` |
| `_syncBrandWidth` | 9370 | 28 | — | `_fitAppLogo` `applyCompanyBranding` |
| `_syncCabecera` | 9348 | 11 | — | — |
| `_syncCfgBell` | 25859 | 103 | `_cfgCardAction` `_cfgKey` `_dismissSysCard` `_fmtWhen` `_he` `_qtyText` `_todoDo` `_todoDrop` `_todoLoad` | `_renderCfgDeck` `_renderSysDeck` `_renderTodoDeck` |
| `_syncCostLabel` | 15379 | 12 | `_costLabelFor` `_he` `_packFactor` `_syncPackCostMath` `_syncPackNote` | `_matLineTpl` `_packSave` |
| `_syncCostZeroHint` | 15570 | 11 | — | `_matLineTpl` |
| `_syncEntryOffer` | 30092 | 11 | — | `_markArrivedFromPopup` `openIncomingModal` |
| `_syncModalShield` | 24178 | 31 | `_shieldObserve` `_topOpenOverlay` | `_initModalShield` |
| `_syncMoveMatTotal` | 13536 | 29 | `_readAdjust` | `_applyMoveMaterial` `_fueraAplicar` `_fueraOrigenAuto` `_syncAdjustCount` `setModalType` `validateTransferRows` |
| `_syncMoveTypeBarForRdw` | 28476 | 13 | — | `_rdwMoveFromDrawer` `openMoveModal` |
| `_syncMovSelectAll` | 11824 | 12 | — | `_clearMovSelection` `renderMovements` `toggleMovSelect` |
| `_syncPackCostMath` | 15536 | 21 | `_infoIc` `_packFactor` | `_matLineTpl` `_syncCostLabel` |
| `_syncPackNote` | 15408 | 27 | `_he` `_isPackUnit` `_packAsk` `_packFactor` | `_syncCostLabel` |
| `_syncProductLinks` | 9292 | 23 | — | `applyCompanyBranding` |
| `_syncSaveDisabledForBadFiles` | 24810 | 7 | `_hasRejectedFiles` | `_updateDocPhotoCount` |
| `_syncSettingsTabButtons` | 20641 | 5 | — | `_renderSettingsTab` |
| `_syncTransferSrcRacks` | 12702 | 14 | `_escAttr` `_he` | `renderTransferLocPicker` |
| `_syncUsrSelectAll` | 33356 | 12 | — | `_renderUsersTable` `toggleUsrSelect` |
| `_sysActId` | 18029 | 1 | — | `_renderSystemTab` |
| `_sysActRefHtml` | 18075 | 13 | `_he` `_showMovementRows` | `_renderSystemTab` |
| `_sysCacheDrop` | 19007 | 1 | — | `_doDeleteMovementRow` `_emptyTrash` `_emptyTrashSeguir` `_fillMovIds` `_restoreMovement` `_tandaPaso` `_trashDrop` `_undoImport` `_vacDeshacerAhora` |
| `_sysCacheGet` | 18990 | 14 | — | `_loadMovIdStatus` `_loadTrash` `_loadUsersTable` `_trashDrop` |
| `_sysCachePut` | 19004 | 3 | — | `_guardarUsuario_` `_loadMovIdStatus` `_loadTrash` `_loadUsersTable` `_trashDrop` `deleteUserPermanently` `toggleSelectedUsers` |
| `_sysCajaInicial` | 36248 | 5 | `_he` `_sysSeccionBloqueada` | `_renderSystemTab` |
| `_sysCargarSiAbierta` | 36222 | 4 | `_sysSeccionBloqueada` | `_renderSystemTab` |
| `_sysLoad` | 19646 | 60 | `_he` `_sysRemember` | `_loadAiStatus` `_loadBackupStatus` `_loadDailyReport` `_loadMoves` `_loadSpaceUsage` |
| `_sysRemember` | 19637 | 5 | — | `_saveDailyReport` `_sysLoad` `_vacDeshacerAhora` |
| `_sysRutina` | 34656 | 1 | — | `_announceSystemActivity` |
| `_sysSeccionBloqueada` | 36217 | 3 | — | `_sysCajaInicial` `_sysCargarSiAbierta` |
| `_tandaPaso` | 12055 | 101 | `_busyDelay` `_h` `_isBusyError` `_progEnd` `_progFinish` `_progPararQuitar` `_progStepN` `_quitarMovimientosPorId` `_stripTags` `_sysCacheDrop` `deleteMovements` `loadDataFromGoogle` `processMovement` `showToast` | `_borrarEnTanda` |
| `_terminarPropagacion` | 18273 | 15 | `_reloadWhenIdle` `_verLaEntradaDeLaEntrega` `renderAll` `showToast` | `_propagarALaEntrada` |
| `_textoDeshecho` | 20552 | 14 | — | `_undoImport` |
| `_thisWeeksDeliveries` | 31378 | 15 | `_incStillPending` `_isoDate` | `_refreshMorningPopup` `checkMorningPopup` `openWeekSchedule` |
| `_timeOfDayGreeting` | 33030 | 6 | — | `_applyMorningGreeting` |
| `_tipEnter` | 23755 | 9 | `_tipShow` | — |
| `_tipFollow` | 23795 | 8 | `_tipHide` `_tipPlace` | — |
| `_tipHide` | 23749 | 5 | — | `_tipFollow` |
| `_tipNode` | 23692 | 9 | — | `_tipPlace` `_tipShow` |
| `_tipPlace` | 23732 | 1 | `_floatPlace` `_tipNode` | `_tipFollow` `_tipShow` |
| `_tipShow` | 23734 | 14 | `_tipNode` `_tipPlace` | `_tipEnter` |
| `_toastIgual` | 35631 | 13 | — | `showToast` |
| `_todayIso` | 31089 | 3 | `_isoDate` | `exportMovementsCSV` `exportProjectCSV` `openMoveModal` |
| `_todoAdd` | 34794 | 22 | `_renderTodoDeck` `_todoLoad` `_todoSave` `showToast` | `saveIncomingItem` |
| `_todoDo` | 34838 | 15 | `_entryFromIncoming` `_renderTodoDeck` `_todoLoad` | `_paintDeck` `_syncCfgBell` |
| `_todoDrop` | 34831 | 6 | `_renderTodoDeck` `_todoLoad` `_todoSave` | `_entryTodoResolve` `_paintDeck` `_syncCfgBell` |
| `_todoLoad` | 34774 | 12 | — | `_renderTodoDeck` `_syncCfgBell` `_todoAdd` `_todoDo` `_todoDrop` |
| `_todoSave` | 34787 | 4 | — | `_todoAdd` `_todoDrop` |
| `_toggleAttachRemove` | 24553 | 4 | `_renderAttachExistingDocs` | `_renderAttachExistingDocs` |
| `_toggleBackup` | 19827 | 19 | `_drawBackupBox` `_h` `_loadBackupStatus` `processMovement` `setBackupEnabled` `showToast` | `_drawBackupBox` |
| `_toggleMovFiltros` | 10973 | 4 | — | — |
| `_toggleRdwActions` | 27307 | 21 | `_rdwTitle` `_rdwTitleRack` | — |
| `_topOpenOverlay` | 24140 | 10 | `_shieldOverlays` | `_onShieldKeydown` `_syncModalShield` |
| `_trashDrop` | 18942 | 15 | `_escAttr` `_loadTrash` `_paintTrash` `_rowLeave` `_sysCacheDrop` `_sysCacheGet` `_sysCachePut` | `_restoreMovement` |
| `_trasMoverLoc` | 21843 | 5 | `_locMarkDirty` `_redrawLocGroups` | `_locBarra` |
| `_triggerRackPhotoUpload` | 28944 | 4 | — | — |
| `_ubicacionDesconocida` | 14134 | 74 | `_crearUbicacionYSeguir` `_ponerUbicacion` `_showConfirm` | `_errorConocido` |
| `_ubicacionesConocidas` | 26222 | 8 | — | `_avisarUbicacion` |
| `_ubicacionNoExiste` | 13932 | 17 | — | `_primeraUbicacionMala` |
| `_ubicacionParecida` | 26235 | 17 | — | `_avisarUbicacion` |
| `_undoImport` | 20567 | 68 | `_btnBusy` `_btnReset` `_drawImportHistory` `_h` `_progEnd` `_progStart` `_showConfirm` `_sysCacheDrop` `_textoDeshecho` `loadDataFromGoogle` `processMovement` `showToast` `undoImport` | `_drawImportHistory` |
| `_unqueueCfgAdd` | 25445 | 9 | `_cfgKey` `_deckCardLeave` `_renderCfgDeck` | `_cfgAddInline` |
| `_updateDocPhotoCount` | 24903 | 25 | `_syncSaveDisabledForBadFiles` | `_addRejectedFileChip` `_handlePhotoFiles` `addDocGroup` `addDriveRef` |
| `_updateMovActionBar` | 11846 | 35 | `_movCanAct` `_selectedMovements` | `_clearMovSelection` `deleteSelectedMovements` `renderMovements` `toggleMovSelect` `toggleMovSelectAll` |
| `_updateMoveSubmitState` | 7415 | 13 | `_moveFormProblem` | `_applyMoveMaterial` `_entryFromIncoming` `closeModal` `openMoveModal` |
| `_updateStockSelectBar` | 10184 | 13 | `_selectedStockRows` | `clearStockSelection` `renderStock` `toggleStockSelect` |
| `_updateUsrActionBar` | 33380 | 49 | `_selectedUsers` | `_renderUsersTable` `toggleUsrSelect` `toggleUsrSelectAll` |
| `_userCellHtml` | 8360 | 11 | `_escAttr` `_he` `_personName` | `renderMovements` |
| `_userFormMsg` | 33712 | 8 | — | `_guardarUsuario_` `deleteUserPermanently` `resetUserForm` `saveUser` |
| `_userInlineHtml` | 8395 | 7 | `_escAttr` `_he` `_personName` | `_paintTrash` |
| `_usrPickable` | 33329 | 1 | — | `_selectedUsers` |
| `_vacAbrirDesdeEstante` | 27449 | 4 | `closeRackDrawer` `openMoveContents` | `openRackDrawer` |
| `_vacAll` | 27768 | 4 | `_vacRedibujar` | — |
| `_vacAviso` | 27773 | 6 | — | `_vacRedibujar` `_vacSubmit` `openMoveContents` |
| `_vacClave` | 27445 | 3 | `_normKey` | `_vacElegidas` `_vacRedibujar` `_vacSubmit` `openMoveContents` |
| `_vacCorto` | 27436 | 5 | — | `_vacSubmit` |
| `_vacDeshacer` | 27821 | 15 | `_showConfirm` `_vacDeshacerAhora` | `_paintMoves` `_vacSubmit` |
| `_vacDeshacerAhora` | 27837 | 55 | `_acWrite` `_h` `_humanErr` `_limpiarGuardando` `_marcarGuardando` `_paintMoves` `_sysCacheDrop` `_sysRemember` `loadDataFromGoogle` `showToast` `undoMoveBatch` | `_vacDeshacer` |
| `_vacDestAllChanged` | 27736 | 14 | `_vacEstaMixto` `_vacRedibujar` | — |
| `_vacDestinos` | 27665 | 7 | `_normKey` | `openMoveContents` |
| `_vacElegidas` | 27782 | 23 | `_qty` `_vacClave` | `_vacRedibujar` `_vacSubmit` |
| `_vacEstaMixto` | 27730 | 5 | — | `_vacDestAllChanged` |
| `_vacInfo` | 27683 | 8 | — | — |
| `_vacLotes` | 28033 | 8 | — | `_vacRedibujar` `_vacSubmit` |
| `_vacOpcionMixta` | 27726 | 4 | — | `_vacSincroDestino` |
| `_vacPorque` | 28048 | 8 | `_stripTags` | `_vacSubmit` |
| `_vacRedibujar` | 27893 | 99 | `_vacAviso` `_vacClave` `_vacElegidas` `_vacLotes` `_vacSincroDestino` | `_vacAll` `_vacDestAllChanged` `_vacSubmit` `openMoveContents` |
| `_vacSincroDestino` | 27752 | 12 | `_vacOpcionMixta` | `_vacRedibujar` |
| `_vacSubmit` | 28057 | 200 | `_acWrite` `_aplicarStockDelServidor` `_btnBusy` `_btnDone` `_errorConocido` `_h` `_humanErr` `_limpiarGuardando` `_marcarGuardando` `_normKey` `_stripTags` `_vacAviso` `_vacClave` `_vacCorto` `_vacDeshacer` `_vacElegidas` `_vacLotes` `_vacPorque` `_vacRedibujar` `closeModal` `loadDataFromGoogle` `moveLocationContents` `openMoveContents` `renderAll` `showToast` | — |
| `_valorLegible` | 18137 | 5 | — | `_ofrecerCorregirLaEntrada` |
| `_verLaEntradaDeLaEntrega` | 18289 | 8 | `_entradasDeLaEntrega` `_showMovementRows` `showToast` | `_terminarPropagacion` |
| `_vigilarGuardar` | 35121 | 49 | — | `_barraMarcados` `_drawDailyReport` `_renderCompanyTab` `_renderPermissionsTab` |
| `_vigilarVentanasQueSeAbren` | 35245 | 65 | `_btnReset` `_equisMedir` | — |
| `_visibleColCount` | 8004 | 9 | `_colHidden` `_colOrder` `_colSuppressed` | `renderMovements` `renderStock` |
| `_weekArrivals` | 31262 | 11 | `_incInWeek` `_incOnDay` | `openWeekSchedule` `showMorningPopup` |
| `_weekBounds` | 31229 | 6 | `_isoDate` | `_incInWeek` `_overdueThisWeek` |
| `_wireColEdit` | 8276 | 50 | `_colCfg` `_colHidden` `_colOrder` `_saveColView` | `renderColHead` `renderMovements` |
| `_wireImportSheetPicker` | 20058 | 4 | `_parseImportSheet` | `_parseImportSheet` `_renderImportPreview` |
| `_wireLocDnD` | 21849 | 52 | `_locMarkDirty` `_redrawLocGroups` | `_redrawLocGroups` |
| `_wireLocMerge` | 21683 | 6 | `_locBarra` | `_redrawLocGroups` |
| `_wireSimilarGroups` | 22111 | 59 | `_applyMergeLocally` `_btnBusy` `_dismissSimGroup` `_h` `_mergeFailed` `_refreshSimHeader` `_rowLeave` `_showConfirm` `mergeConfigValues` `processMovement` | `_renderSettingsTab` |
| `_wireTarjetas` | 11056 | 31 | `_enModoTarjeta` `_sincronizarTarjetas` | `_wireTarjetasMov` `_wireTarjetasStock` |
| `_wireTarjetasMov` | 11049 | 1 | `_wireTarjetas` | — |
| `_wireTarjetasStock` | 11050 | 1 | `_wireTarjetas` | — |
| `_wizAddEmpty` | 8805 | 10 | `_wizCaja` `_wizDibuja` | `_wizHd` `_wizTecla` `wizRender` |
| `_wizAddUserRow` | 8954 | 11 | `_wizDrawUsers` `_wizSyncUsers` | `_wizDrawUsers` `wizRender` |
| `_wizCaja` | 8794 | 5 | — | `_wizAddEmpty` `_wizDibuja` `_wizParpadea` |
| `_wizChoca` | 8818 | 6 | `_wizLee` | `_wizCommit` |
| `_wizCommit` | 8840 | 17 | `_wizChoca` `_wizNorm` `_wizParpadea` `_wizPone` `showToast` | `_wizDibuja` `_wizTecla` |
| `_wizDibuja` | 8878 | 31 | `_escAttr` `_wizCaja` `_wizCommit` `_wizLee` `_wizQuita` `_wizTecla` | `_wizAddEmpty` `_wizGenerate` `_wizPreset` `_wizQuita` `wizRender` |
| `_wizDrawUsers` | 8975 | 15 | `_escAttr` `_wizAddUserRow` `_wizRemoveUser` | `_wizAddUserRow` `_wizRemoveUser` `wizRender` |
| `_wizExpand` | 8918 | 11 | — | `_wizGenerate` |
| `_wizGenerate` | 8930 | 18 | `_wizDibuja` `_wizExpand` `showToast` | `wizRender` |
| `_wizHd` | 8910 | 5 | `_wizAddEmpty` | `wizRender` |
| `_wizLee` | 8788 | 3 | — | `_wizChoca` `_wizDibuja` `_wizTecla` |
| `_wizLogoPick` | 8755 | 9 | `_resizeLogoFile` | `wizRender` |
| `_wizNorm` | 8799 | 1 | — | `_wizCommit` `_wizPurga` `wizValidate` |
| `_wizParpadea` | 8827 | 9 | `_wizCaja` | `_wizCommit` |
| `_wizPone` | 8791 | 3 | — | `_wizCommit` `_wizTecla` |
| `_wizPreset` | 8765 | 6 | `_wizDibuja` | `wizRender` |
| `_wizPurga` | 8871 | 6 | `_wizNorm` | `wizCollect` |
| `_wizQuita` | 8816 | 1 | `_wizDibuja` | `_wizDibuja` |
| `_wizRemoveUser` | 8965 | 1 | `_wizDrawUsers` `_wizSyncUsers` | `_wizDrawUsers` |
| `_wizSyncUsers` | 8967 | 7 | — | `_wizAddUserRow` `_wizRemoveUser` `wizFinish` |
| `_wizTecla` | 8858 | 11 | `_wizAddEmpty` `_wizCommit` `_wizLee` `_wizPone` | `_wizDibuja` |
| `_wqPump` | 14670 | 6 | `_cierreDeTanda` | `_acWrite` |
| `abrirNovedades` | 37563 | 20 | `_nvGuardar` `_nvPintar` `_nvPintarPunto` | `_nvAlArrancar` |
| `addDocGroup` | 24588 | 93 | `_arrastrarParaOrdenar` `_camaraOtraVez` `_handlePhotoFiles` `_he` `_suggestedDocName` `_updateDocPhotoCount` `addDriveRef` `toggleDriveAttach` `triggerCameraCapture` `triggerGalleryPick` | `resetAttachDocBuilder` `resetDocBuilder` |
| `addDriveRef` | 24871 | 31 | `_updateDocPhotoCount` `extractDriveId` `showToast` | `addDocGroup` |
| `addExitLocRowMat` | 16167 | 24 | `_escAttr` `removeExitLocRowMat` `syncExitMatTotal` `syncExitRackAvail` | `addExitMatLine` `autoFillExitMatRows` |
| `addExitMatLine` | 16093 | 64 | `_catHelperHtml` `_catOptions` `_checkExitMatSuggest` `addExitLocRowMat` `autoFillExitMatRows` `removeExitMatLine` `syncExitRackAvail` `updateExitMatNameList` | `_fillExitLinesFrom` `_initMultiExitSection` |
| `addExitRow` | 12608 | 20 | `removeExitRow` `updateExitTotal` `validateExitRows` | `autoFillExitRows` `openMoveModal` |
| `addLocRow` | 12565 | 20 | `removeLocRow` `updateLocTotal` `updateNotifyPreview` | `openMoveModal` |
| `addLocRowMat` | 15757 | 14 | `_attachMatLocQtyListener` `removeLocRowMat` `syncMatLineQty` | `_matLineTpl` `addMatLine` |
| `addMatLine` | 15705 | 29 | `_fillSharedFromHistory` `_matLineTpl` `addLocRowMat` `updateMatLineNameList` `updateMultiMatTotal` | `_initMultiMatSection` |
| `addTransferRow` | 12776 | 43 | `removeTransferRow` `renderTransferLocPicker` `validateTransferRows` | `_initMultiTransferSection` `_prefillMoveModalMaterial` `addTransferRowFromChip` |
| `addTransferRowFromChip` | 12740 | 35 | `_qty` `addTransferRow` `renderTransferLocPicker` `validateTransferRows` | `renderTransferLocPicker` |
| `adjustIsDown` | 9634 | 3 | — | `renderMovements` `renderProjectView` |
| `aiExtractFromIncoming` | 33234 | 27 | `_applyAiResultToIncomingModal` `_pickFileForAI` `_readFileAsBase64` `extractDocumentInfo` | — |
| `aiExtractFromModal` | 33172 | 24 | `_applyAiResultToEntryModal` `_pickFileForAI` `_readFileAsBase64` `extractDocumentInfo` | — |
| `applyCompanyBranding` | 9171 | 87 | `_fetchPrivateFile` `_fitAppLogo` `_setFavicon` `_syncBrandWidth` `_syncProductLinks` | `_saveCompanyProfile` `loadDataFromGoogle` |
| `applyRoleUI` | 36867 | 69 | `_basicPintar` `_escPintarBoton` `_ponerEquis` `_setAccountIdentity` | `loadDataFromGoogle` |
| `applySimilarHint` | 25159 | 8 | `checkStock` `updateNotifyPreview` | — |
| `autoExtractName` | 13696 | 9 | `updateNotifyPreview` | — |
| `autoFillExitMatRows` | 16841 | 18 | `_normKey` `addExitLocRowMat` `nt` `showToast` `syncExitRackAvail` | `_applyExitMatSuggest` `_fillExitLinesFrom` `addExitMatLine` |
| `autoFillExitRows` | 12891 | 27 | `_normKey` `addExitRow` `nt` | — |
| `buildDocMap` | 10112 | 45 | `_mdyToIso` `nt` | `renderStock` |
| `catBadge` | 9667 | 5 | `_he` `nt` | `_filterMatList` `_incItemHtml` `_incRowHtml` `_monSectionHtml` `_renderPacksPanel` `renderMovements` `renderStock` |
| `cerrarNovedades` | 37584 | 5 | `_nvPintarPunto` | `_nvPintar` |
| `checkMorningPopup` | 31153 | 20 | `_incOnDay` `_incStillPending` `_isoDate` `_thisWeeksDeliveries` `showMorningPopup` | `loadDataFromGoogle` |
| `checkStock` | 13647 | 38 | `_fillQtyFromAvail` `_he` `_normKey` `locSummary` `nt` | `_applyAiResultToEntryModal` `_applyMoveMaterial` `_prefillMoveModalMaterial` `applySimilarHint` `setModalType` |
| `clearStockSelection` | 10198 | 5 | `_updateStockSelectBar` | `closeModal` |
| `closeAccountMenu` | 37640 | 11 | — | `openLegal` |
| `closeIfOutside` | 24276 | 5 | `_flashModalHeader` | — |
| `closeMediaPreview` | 28935 | 8 | `_releaseMediaPreviewBlob` | — |
| `closeModal` | 24246 | 26 | `_btnReset` `_clearRowModes` `_nudgeSettingsClosed` `_refreshCatHelpers` `_updateMoveSubmitState` `clearStockSelection` `refreshCategoryDropdowns` `refreshDropdowns` `resetAttachDocBuilder` | `_aiSetupFromEmail` `_cerrarYSeguir` `_emailSaveAll` `_guardarUsuario_` `_incDupCrearIgual` `_incDupEditarLaQueExiste` `_incomingDeleted` `_quienGuardar` `_quienSaltar` `_showMovementRows` `_submitAttachmentYa` `_vacSubmit` `closeMoveModalGuarded` `deleteUserPermanently` `saveEditMov` `saveIncomingItem` `saveMonitorSettings` `submitLockMaterial` `submitMultiEntry` `submitMultiExit` `submitReassign` `submitReportIssue` |
| `closeMorningPopup` | 33134 | 9 | `_isoDate` | — |
| `closeMoveModalGuarded` | 24480 | 12 | `_moveModalHasData` `_showConfirm` `closeModal` | — |
| `closeRackDrawer` | 28755 | 4 | — | `_rdwMoveFromDrawer` `_rdwReassignFromDrawer` `_refreshOpenRackDrawer` `_vacAbrirDesdeEstante` |
| `deleteIncomingItem` | 30810 | 11 | `_doDeleteIncomingItem` `_showConfirm` | — |
| `deleteMovementRow` | 11735 | 17 | `_doDeleteMovementRow` `_movByRowIdx` `_progStart` `_showConfirm` | `renderMovements` |
| `deleteSelectedMovements` | 11957 | 52 | `_borrarEnTanda` `_doDeleteMovementRow` `_progStart` `_selectedMovements` `_showConfirm` `_updateMovActionBar` | — |
| `deleteSelectedUser` | 33700 | 6 | `_selectedUsers` `deleteUserPermanently` | — |
| `deleteUserPermanently` | 33653 | 43 | `_btnBusy` `_btnDone` `_h` `_renderUsersTable` `_showConfirm` `_sysCachePut` `_userFormMsg` `closeModal` `deleteUserRow` `processMovement` `showToast` | `deleteSelectedUser` |
| `dismissToast` | 35725 | 6 | — | `_limpiarGuardando` `showToast` |
| `displayName` | 8327 | 3 | — | `exportMovementsCSV` `exportProjectCSV` `renderMovements` `renderProjectView` `sendPmGroupedEmails_` `updateMatList` |
| `drawInventoryCharts` | 12531 | 32 | `_cargarCharts` `_rotulosDeBarra` | — |
| `editSelectedMovement` | 11927 | 5 | `_selectedMovements` `openEditMovModal` | — |
| `editSelectedUser` | 33488 | 5 | `_selectedUsers` `editUser` | — |
| `editUser` | 33597 | 28 | `_mostrarInvitar` | `editSelectedUser` |
| `exitSelectedStock` | 10239 | 59 | `_exitBloqueado` `_fillExitLinesFrom` `_selectedStockRows` `_showConfirm` `openMoveModal` | — |
| `exportMovementsCSV` | 26561 | 17 | `_csvCell` `_todayIso` `displayName` `nt` | — |
| `exportProjectCSV` | 26579 | 16 | `_csvCell` `_todayIso` `displayName` `nt` | — |
| `extractDriveId` | 10703 | 10 | — | `_fetchPrivateFile` `_renderAttachExistingDocs` `addDriveRef` `renderDocLinks` `renderStock` |
| `finishColEdit` | 8218 | 31 | `_colCfg` `_colDef` `_h` `_labelKey` `_ownsLabelKey` `_setColBarMode` `processMovement` `saveColumnPrefs` `showToast` | — |
| `getBase64` | 8453 | 31 | `_leerBase64Crudo` | `_onReportIssuePhotos` |
| `loadDataFromGoogle` | 34126 | 199 | `_announceSystemActivity` `_applyData` `_checkVersionMatch` `_connDatosAlDia` `_handleNeedsSetup` `_he` `_hideSplash` `_loadCache` `_nvAlArrancar` `_offerSetupIfUnconfigured` `_refreshOpenExitForm` `_restoreTab` `_saveCache` `_setAccountIdentity` `_showAccessDeniedScreen` `_showGoogleSignIn` `_showSetupNudge` `applyCompanyBranding` `applyRoleUI` `checkMorningPopup` `getInitialData` `getSetupState` `refreshCategoryDropdowns` `refreshDropdowns` `refreshProjectDropdown` `renderActiveUsers` `renderAll` `setConnStatus` `setLoading` `showToast` | `_applyCfgChangeLocally` `_catBarra` `_cfgPickBarra` `_commitImport` `_emailSaveAll` `_incomingDeleted` `_locBarra` `_matCall` `_pulseOk` `_rebuildStockNow` `_reloadWhenIdle` `_signOut` `_tandaPaso` `_undoImport` `_vacDeshacerAhora` `_vacSubmit` `saveEditMov` `wizFinish` |
| `locSummary` | 9475 | 6 | — | `checkStock` `renderStock` |
| `monitorSelectAll` | 29571 | 15 | `_renderMonitor` | — |
| `moveBadge` | 9603 | 17 | `normMT` | `renderMovements` |
| `normMT` | 9596 | 6 | `nt` | `moveBadge` `renderMovements` `renderProjectView` `renderStats` `rowClass` |
| `nt` | 7148 | 1 | — | `_buildRackMap` `_catLabelFor` `_checkExitMatSuggest` `_checkIncomingSuggest` `_checkStockSuggest` `_entryFromIncoming` `_exitLiveNotice` `_fillEditGapsFromHistory` `_fillExitLinesFrom` `_fillSharedFromHistory` `_findSimilarMaterial` `_fueraAplicar` `_fueraDelMaterial` `_fueraOrigenAuto` `_fueraSobrante` `_fueraSugerir` `_incDupPreguntar` `_incDuplicados` `_incMatchesMove` `_lvReasons` `_monToggleItem` `_renderCategoriesTab` `_renderMonitor` `_soleRackFor` `_stockMatchesFor` `autoFillExitMatRows` `autoFillExitRows` `buildDocMap` `catBadge` `checkStock` `exportMovementsCSV` `exportProjectCSV` `normMT` `openEditMovModal` `openMonitorModal` `openRackDrawer` `openReassignModal` `renderMovements` `renderProjectView` `renderStock` `renderTransferLocPicker` `renderWarehouseMap` `submitMultiEntry` `syncExitRackAvail` `triggerSimilarCheck` `updateExitMatNameList` `updateMatLineNameList` `updateMatList` `validateExitRows` `validateTransferRows` |
| `nz` | 7147 | 1 | — | — |
| `openAttachModal` | 24558 | 12 | `_parseDocLinksList` `_renderAttachExistingDocs` `resetAttachDocBuilder` | `renderMovements` |
| `openCategorySettings` | 7232 | 4 | `openSettingsModal` | `_catHelperHtml` |
| `openEditMovModal` | 38010 | 65 | `_fillEditGapsFromHistory` `nt` `showToast` | `editSelectedMovement` `renderMovements` |
| `openEmailImport` | 30874 | 9 | — | — |
| `openIncomingModal` | 29945 | 79 | `_he` `_incFirstDocUrl` `_incSetCategory` `_incSyncDateMode` `_isoDate` `_privImgTag` `_syncEntryOffer` | `_incDupEditarLaQueExiste` `_markArrivedFromPopup` |
| `openLegal` | 37607 | 11 | `closeAccountMenu` | — |
| `openLockModal` | 29038 | 15 | `_proPitch` | — |
| `openMediaPreview` | 28795 | 121 | `_dataUrlToBlob` `_fetchPrivateFile` `_he` `_releaseMediaPreviewBlob` | — |
| `openMonitorModal` | 29364 | 39 | `_renderMonitor` `_shrinkMonitorNames` `nt` | — |
| `openMoveContents` | 27454 | 174 | `_buildRackMap` `_escAttr` `_findLock` `_he` `_vacAviso` `_vacClave` `_vacDestinos` `_vacRedibujar` | `_repintarTrasReserva` `_vacAbrirDesdeEstante` `_vacSubmit` |
| `openMoveModal` | 12943 | 89 | `_equisMedir` `_focusMoveName` `_initMultiTransferSection` `_syncMoveTypeBarForRdw` `_todayIso` `_updateMoveSubmitState` `addExitRow` `addLocRow` `resetDocBuilder` `setModalType` | `_entryFromIncoming` `_escHacer` `_rdwMoveFromDrawer` `exitSelectedStock` |
| `openRackDrawer` | 27158 | 120 | `_buildRackMap` `_findLock` `_he` `_pintarSiCambia` `_rdwBoton` `_rdwTitle` `_vacAbrirDesdeEstante` `nt` | `_escHacer` `_refreshOpenRackDrawer` `_repintarCajonSiProcede` |
| `openReassignModal` | 28258 | 56 | `_catOptions` `_findLock` `_he` `_normKey` `_raSyncDesde` `nt` | `_rdwReassignFromDrawer` |
| `openReportIssueModal` | 9402 | 15 | `_renderReportIssuePreview` | — |
| `openSettingsModal` | 17350 | 33 | `_clearRowModes` `_filterSettingsSidebar` `_loadSettings` `_pintarVersionAjustes` `_renderSettingsTab` | `_aiSetupFromEmail` `_nudgeSetUpNow` `_openSystemActivity` `openCategorySettings` |
| `openUserForm` | 33482 | 5 | `resetUserForm` | — |
| `openUsersModal` | 33288 | 5 | `_loadUsersTable` `resetUserForm` | — |
| `openWeekSchedule` | 32967 | 13 | `_isoDate` `_overdueThisWeek` `_thisWeeksDeliveries` `_weekArrivals` `showMorningPopup` `showToast` | — |
| `printSelectedLabels` | 11914 | 12 | `_labelsFromMovements` `_openLabels` `_selectedMovements` `showToast` | — |
| `qrBytes` | 31579 | 12 | — | `qrCodewords` |
| `qrCodewords` | 31600 | 48 | `qrBytes` `qrDatosDe` `qrEC` `qrVersionPara` | `qrMatriz` |
| `qrDatosDe` | 31573 | 4 | — | `qrCodewords` `qrVersionPara` |
| `qrEC` | 31542 | 11 | `qrGenPoly` `qrMul` | `qrCodewords` |
| `qrFormato` | 31784 | 8 | — | `qrGenerar` |
| `qrGenerar` | 31802 | 40 | `qrFormato` `qrMascara` `qrMatriz` `qrPenaliza` `qrVersionBits` | `qrSvg` |
| `qrGenPoly` | 31527 | 13 | `qrMul` | `qrEC` |
| `qrMascara` | 31726 | 12 | — | `qrGenerar` |
| `qrMatriz` | 31650 | 75 | `qrCodewords` | `qrGenerar` |
| `qrMul` | 31521 | 4 | — | `qrEC` `qrGenPoly` |
| `qrPenaliza` | 31739 | 44 | — | `qrGenerar` |
| `qrSvg` | 31846 | 19 | `qrGenerar` | `_labelQr` `_locLabelHtml` |
| `qrVersionBits` | 31793 | 7 | — | `qrGenerar` |
| `qrVersionPara` | 31592 | 7 | `qrDatosDe` | `qrCodewords` |
| `refreshCategoryDropdowns` | 7242 | 29 | `_catOptions` `_refreshCatHelpers` | `_applyCfgChangeLocally` `closeModal` `loadDataFromGoogle` |
| `refreshDropdowns` | 26453 | 96 | `_recomputeCfgDeck` `updateMatList` | `_applyCfgChangeLocally` `_applyMergeLocally` `_cfgAddValue` `_locBarra` `_locMarkDirty` `closeModal` `loadDataFromGoogle` |
| `refreshProjectDropdown` | 12397 | 7 | — | `loadDataFromGoogle` |
| `releaseEmptyReservationsConfirm` | 26979 | 28 | `_doUnlockMany` `_reservasActivas` `_showConfirm` `showToast` | — |
| `removeExitLocRowMat` | 16192 | 6 | `syncExitMatTotal` `syncExitRackAvail` | `addExitLocRowMat` |
| `removeExitMatLine` | 16158 | 8 | `updateMultiExitTotal` | `addExitMatLine` |
| `removeExitRow` | 12629 | 7 | `updateExitTotal` `validateExitRows` | `addExitRow` |
| `removeLocRow` | 12586 | 6 | `updateLocTotal` | `addLocRow` |
| `removeLocRowMat` | 15772 | 6 | `syncMatLineQty` | `addLocRowMat` |
| `removeMatLine` | 15749 | 7 | `updateMultiMatTotal` | `_matLineTpl` |
| `removeTransferRow` | 12820 | 13 | `renderTransferLocPicker` `validateTransferRows` | `addTransferRow` |
| `renderActiveUsers` | 37775 | 28 | `_displayRole` `_he` | `_pulseOk` `loadDataFromGoogle` `toggleAccountMenu` |
| `renderAll` | 29266 | 43 | `_activeTab` `_refrescarAjustesAbiertos` `_refreshMorningPopup` | `_alsoArrivedSave` `_aplicarStockDelServidor` `_doDeleteMovementRow` `_locMarkDirty` `_quitarMovimientosPorId` `_restoreMovement` `_shortStockFix` `_submitAttachmentYa` `_terminarPropagacion` `_vacSubmit` `loadDataFromGoogle` `saveEditMov` `saveIncomingItem` |
| `renderColHead` | 8181 | 8 | `_colCfg` `_colHeadRowHtml` `_fijarMinTabla` `_wireColEdit` | `_applyColumnPrefs` `renderStock` |
| `renderDocLinks` | 10868 | 42 | `_escAttr` `_he` `_privImgTag` `extractDriveId` | `renderMovements` |
| `renderIncoming` | 29721 | 4 | `renderIncomingTable` `renderIncomingWeekGrid` | — |
| `renderIncomingTable` | 29777 | 77 | `_he` `_incCamposBuscables` `_incIsOverdue` `_incRowHtml` `_isoDate` | `renderIncoming` |
| `renderIncomingWeekGrid` | 29726 | 42 | `_dayLabel` `_incItemHtml` `_incOnDay` `_isoDate` | `renderIncoming` |
| `renderMovements` | 11088 | 508 | `_buscarTambienEnElArchivo` `_celdaDeTarjeta` `_colHeadRowHtml` `_colHidden` `_colOrder` `_escAttr` `_fijarMinTabla` `_he` `_loadMoreMovements` `_movCanAct` `_movsMasNuevoPrimero` `_pintarSiCambia` `_sincronizarBotonFiltros` `_sincronizarTarjetasMov` `_syncMovSelectAll` `_updateMovActionBar` `_userCellHtml` `_visibleColCount` `_wireColEdit` `adjustIsDown` `catBadge` `deleteMovementRow` `displayName` `moveBadge` `normMT` `nt` `openAttachModal` `openEditMovModal` `renderDocLinks` `rowClass` `signoPorLaForma` `toggleMovSelect` | `_loadMoreMovements` `_loadOlderHistoryClicked` `_pintarGuardado` `_showMovementRows` `_spotMovementRows` |
| `renderProjectView` | 12405 | 67 | `_canSeeCosts` `_he` `_personLabel` `_statLabel` `adjustIsDown` `displayName` `normMT` `nt` `signoPorLaForma` `stockBadge` | — |
| `renderStats` | 9944 | 166 | `_alertasDeStock` `_buildStockDetailPanel` `_canSeeCosts` `_normKey` `_reservasResumen` `_statLabel` `normMT` | `saveMonitorSettings` |
| `renderStock` | 10480 | 216 | `_boneyardMarca` `_catLabelFor` `_celdaDeTarjeta` `_colHidden` `_colOrder` `_colSuppressed` `_escAttr` `_he` `_levelsCell` `_lockLines` `_privImgTag` `_sincronizarTarjetas` `_stockLocks` `_stockState` `_updateStockSelectBar` `_visibleColCount` `buildDocMap` `catBadge` `extractDriveId` `locSummary` `nt` `renderColHead` `stockBadge` `toggleStockSelect` | `_doUnlockMany` `_handleRackPhotoFileChange` `_quitarFotoDeEstante` `_repintarTrasReserva` `submitLockMaterial` |
| `renderTransferLocPicker` | 12653 | 45 | `_escAttr` `_he` `_normKey` `_syncTransferSrcRacks` `addTransferRowFromChip` `nt` | `_applyMoveMaterial` `_prefillMoveModalMaterial` `addTransferRow` `addTransferRowFromChip` `removeTransferRow` |
| `renderWarehouseMap` | 26644 | 166 | `_buildRackMap` `_classifyLocation` `_he` `_letterSort` `_locacionesHuerfanas` `_normKey` `_pintarSiCambia` `_reservasTiraHtml` `nt` | `_doUnlockMany` `_handleRackPhotoFileChange` `_quitarFotoDeEstante` `_repintarTrasReserva` `submitLockMaterial` |
| `resetAttachDocBuilder` | 25080 | 6 | `addDocGroup` | `closeModal` `openAttachModal` |
| `resetColEdit` | 8250 | 24 | `_colCfg` `_defaultColOrder` `_h` `_ownsLabelKey` `_saveColView` `_showConfirm` `processMovement` `saveColumnPrefs` | — |
| `resetDocBuilder` | 25067 | 11 | `_docsPlegar` `addDocGroup` | `openMoveModal` |
| `resetUserForm` | 33626 | 14 | `_mostrarInvitar` `_userFormMsg` | `_guardarUsuario_` `openUserForm` `openUsersModal` |
| `rowClass` | 9773 | 4 | `normMT` | `renderMovements` |
| `runEmailImport` | 30890 | 52 | `_aiSetupFromEmail` `_btnBusy` `_btnLabel` `_h` `_renderEmailDrafts` `parseIncomingEmail` `processMovement` | — |
| `saveEditMov` | 38076 | 94 | `_acWrite` `_aplicarStockDelServidor` `_btnBusy` `_btnLabel` `_clearMovSelection` `_h` `_humanErr` `_setModalBusy` `closeModal` `loadDataFromGoogle` `modifyMovement` `renderAll` `showToast` | — |
| `saveIncomingItem` | 30452 | 209 | `_btnBusy` `_btnDone` `_btnReset` `_busyRetry` `_entryFromIncoming` `_h` `_incAplicarLocal` `_incDupPreguntar` `_incDuplicados` `_limpiarNombre` `_ofrecerCorregirLaEntrada` `_readFileAsBase64` `_reloadWhenIdle` `_stripTags` `_todoAdd` `addIncoming` `closeModal` `processMovement` `renderAll` `showToast` `updateIncoming` | — |
| `saveMonitorSettings` | 29680 | 39 | `_h` `_qty` `_stripTags` `closeModal` `processMovement` `renderStats` `setMonitoredMaterials` `showToast` `updateMinStockBulk` | — |
| `saveUser` | 33721 | 31 | `_dominioParecido` `_guardarUsuario_` `_showConfirm` `_userFormMsg` | — |
| `setConnStatus` | 36940 | 108 | `_barraArriba` `_hideSplash` | `_pulseFail` `_pulseOk` `loadDataFromGoogle` |
| `setLoading` | 35847 | 9 | — | `loadDataFromGoogle` |
| `setModalType` | 13135 | 276 | `_boneyardSync` `_fueraOlvidar` `_initMultiExitSection` `_initMultiMatSection` `_initMultiTransferSection` `_listaNavegador` `_marcarSitioDeFuera` `_origProjMostrar` `_plegarCamposSinUso` `_syncAdjustCount` `_syncMoveMatTotal` `checkStock` `updateMatList` | `_moveTypeBarClick` `openMoveModal` |
| `setRowMode` | 7509 | 6 | `_applyRowMode` | `_rowModeBarHtml` |
| `showMorningPopup` | 33044 | 54 | `_applyMorningGreeting` `_incEntryWhere` `_incItemHtml` `_incOnDay` `_overdueThisWeek` `_weekArrivals` | `_refreshMorningPopup` `checkMorningPopup` `openWeekSchedule` |
| `showTab` | 9818 | 32 | `_basicPestanaFuera` `_clearMovSelection` `_clearRowModes` `_equisMedir` | `_markArrivedFromPopup` `_restoreTab` `_showMovementRows` `submitMultiEntry` |
| `showToast` | 35645 | 80 | `_he` `_toastIgual` `dismissToast` | `_acWrite` `_aiRemoveKey` `_aiSaveKey` `_avisarUbicacion` `_backupNow` `_busyRetry` `_cfgAddInline` `_cfgCardAction` `_clearErrorLog` `_commitImport` `_crearUbicacionYSeguir` `_doDeleteIncomingItem` `_doDeleteMovementRow` `_doUnlockMany` `_doUnlockMaterial` `_eiSave` `_emailSaveAll` `_emptyTrash` `_emptyTrashSeguir` `_entryFromIncoming` `_fillMovIds` `_guardarPrecio` `_guardarUsuario_` `_handlePhotoFiles` `_handleRackPhotoFileChange` `_incDupEditarLaQueExiste` `_incomingDeleted` `_labelsPrint` `_loadOlderHistoryClicked` `_locCreate` `_locDelete` `_locLabelsPrint` `_locMarkDirty` `_marcarGuardando` `_markArrivedFromPopup` `_matBarra` `_mergeFailed` `_moveTypeBarClick` `_ofrecerCorregirLaEntrada` `_onReportIssuePhotos` `_openSystemActivity` `_pmDirAdd` `_pmDirDelete` `_ponerUbicacion` `_propagarALaEntrada` `_quienGuardar` `_quitarFotoDeEstante` `_rebuildStockNow` `_refreshOpenRackDrawer` `_reservaImpide` `_resizeLogoFile` `_restoreMovement` `_runDataCheck` `_saveArchiveCutoff` `_saveDailyReport` `_savePermSwitch` `_saveWarehouseRoleLabel` `_sendDailyReportNow` `_shortStockFix` `_spotMovementRows` `_submitAttachmentYa` `_tandaPaso` `_terminarPropagacion` `_todoAdd` `_toggleBackup` `_undoImport` `_vacDeshacerAhora` `_vacSubmit` `_verLaEntradaDeLaEntrega` `_wizCommit` `_wizGenerate` `addDriveRef` `autoFillExitMatRows` `deleteUserPermanently` `finishColEdit` `loadDataFromGoogle` `openEditMovModal` `openWeekSchedule` `printSelectedLabels` `releaseEmptyReservationsConfirm` `saveEditMov` `saveIncomingItem` `saveMonitorSettings` `submitAttachment` `submitLockMaterial` `submitMultiEntry` `submitMultiExit` `submitReassign` `submitReportIssue` `wizFinish` `wizValidate` |
| `signoPorLaForma` | 9640 | 3 | — | `renderMovements` `renderProjectView` |
| `stockBadge` | 9721 | 4 | `_he` `_stockState` | `renderProjectView` `renderStock` |
| `submitAttachment` | 24038 | 27 | `_collectDocGroups` `_showConfirm` `_submitAttachmentYa` `showToast` | — |
| `submitLockMaterial` | 29054 | 37 | `_btnBusy` `_btnLabel` `_h` `_rebuildLocksIndex` `_repintarCajonSiProcede` `_stripTags` `closeModal` `lockMaterial` `processMovement` `renderStock` `renderWarehouseMap` `showToast` | — |
| `submitMultiEntry` | 16994 | 349 | `_aplicarStockDelServidor` `_btnBusy` `_btnLabel` `_busyRetry` `_cerrarYSeguir` `_collectDocGroups` `_entryTodoResolve` `_entryUnitCost` `_errorConocido` `_falloDeEntorno` `_h` `_labelsFromEntry` `_labelsFromMovements` `_limpiarGuardando` `_offerAlsoArrived` `_openLabels` `_pintarGuardado` `_primerGemelo` `_primeraUbicacionMala` `_qty` `_reabrirConLoEscrito` `_reloadWhenIdle` `_setModalBusy` `_showConfirm` `_stripTags` `addMultiEntry` `closeModal` `nt` `processMovement` `showTab` `showToast` | — |
| `submitMultiExit` | 16860 | 133 | `_aplicarStockDelServidor` `_btnBusy` `_btnLabel` `_busyRetry` `_entryTodoResolve` `_errorConocido` `_h` `_normKey` `_pintarGuardado` `_qty` `_reloadWhenIdle` `_setModalBusy` `_showConfirm` `_stripTags` `addMultiExit` `closeModal` `processMovement` `showToast` | — |
| `submitReassign` | 28351 | 94 | `_aplicarStockDelServidor` `_btnBusy` `_btnDone` `_btnReset` `_errorConocido` `_h` `_isoDate` `_labelsFromMovements` `_openLabels` `_pintarGuardado` `_reloadWhenIdle` `_setModalBusy` `_stripTags` `closeModal` `processMovement` `reassignMaterial` `showToast` | — |
| `submitReportIssue` | 9447 | 27 | `_activeTab` `_btnBusy` `_btnLabel` `_h` `closeModal` `reportIssue` `showToast` | — |
| `switchSettingsTab` | 20666 | 21 | `_clearRowModes` `_limpiarAvisoAjustes` `_renderSettingsTab` | — |
| `syncExitMatTotal` | 16199 | 9 | `_qty` `_qtyText` `updateMultiExitTotal` | `_applyMoveMaterial` `_prefillMoveModalMaterial` `_refreshOpenExitForm` `_shortStockFix` `addExitLocRowMat` `removeExitLocRowMat` |
| `syncExitRackAvail` | 16298 | 21 | `_findLock` `_normKey` `_qty` `nt` | `_applyExitMatSuggest` `_applyMoveMaterial` `_prefillMoveModalMaterial` `_refreshOpenExitForm` `_shortStockFix` `addExitLocRowMat` `addExitMatLine` `autoFillExitMatRows` `removeExitLocRowMat` |
| `syncMatLineQty` | 15779 | 12 | `_qty` `_qtyText` `updateMultiMatTotal` `updateNotifyPreview` | `_applyIncomingSuggest` `_applyMoveMaterial` `_attachMatLocQtyListener` `_entryFromIncoming` `addLocRowMat` `removeLocRowMat` |
| `toggleAccountMenu` | 37620 | 19 | `heartbeat` `renderActiveUsers` | `togglePresence` |
| `toggleCfgBell` | 26140 | 5 | — | — |
| `toggleColEdit` | 8212 | 5 | `_colCfg` `_setColBarMode` | — |
| `toggleDarkMode` | 35742 | 7 | `_setDarkUI` | — |
| `toggleDriveAttach` | 24860 | 10 | — | `addDocGroup` |
| `toggleEntrySameInfo` | 15738 | 10 | — | `_initMultiMatSection` |
| `toggleExitSameDestination` | 16084 | 8 | — | `_initMultiExitSection` |
| `toggleMovSelect` | 11799 | 7 | `_syncMovSelectAll` `_updateMovActionBar` | `renderMovements` |
| `toggleMovSelectAll` | 11810 | 10 | `_updateMovActionBar` | — |
| `togglePresence` | 37653 | 1 | `toggleAccountMenu` | — |
| `toggleReservasTira` | 26825 | 19 | — | — |
| `toggleSelectedUsers` | 33496 | 43 | `_acWrite` `_h` `_progFinDesactivados` `_progFinReactivados` `_progStart` `_renderUsersTable` `_selectedUsers` `_showConfirm` `_sysCachePut` `removeUser` `updateUser` | — |
| `toggleStockDetail` | 10158 | 4 | — | — |
| `toggleStockPanel` | 29345 | 4 | — | — |
| `toggleStockSelect` | 10164 | 6 | `_updateStockSelectBar` | `renderStock` |
| `toggleUsrSelect` | 33337 | 7 | `_syncUsrSelectAll` `_updateUsrActionBar` | `_renderUsersTable` |
| `toggleUsrSelectAll` | 33345 | 10 | `_updateUsrActionBar` | — |
| `triggerCameraCapture` | 24761 | 4 | — | `addDocGroup` |
| `triggerGalleryPick` | 24766 | 4 | — | `addDocGroup` |
| `triggerSimilarCheck` | 25124 | 34 | `_findSimilarMaterial` `nt` | — |
| `unlockMaterialConfirm` | 29111 | 32 | `_doUnlockMaterial` `_lockById` `_showConfirm` | `_resvImpideDialogo` |
| `updateExitMatNameList` | 16320 | 10 | `nt` | `_applyMoveMaterial` `_prefillMoveModalMaterial` `addExitMatLine` |
| `updateExitTotal` | 12637 | 8 | `_qty` `_qtyText` | `addExitRow` `removeExitRow` |
| `updateLocTotal` | 12593 | 13 | `_qty` `_qtyText` `updateNotifyPreview` | `_applyAiResultToEntryModal` `addLocRow` `removeLocRow` |
| `updateMatLineNameList` | 15803 | 14 | `nt` | `_applyMoveMaterial` `_entryFromIncoming` `_matLineTpl` `addMatLine` |
| `updateMatList` | 25169 | 26 | `displayName` `nt` | `_applyAiResultToEntryModal` `refreshDropdowns` `setModalType` |
| `updateMultiExitTotal` | 16209 | 8 | `_qty` `_qtyText` | `_applyMoveMaterial` `_fillExitLinesFrom` `removeExitMatLine` `syncExitMatTotal` |
| `updateMultiMatTotal` | 15792 | 10 | `_qty` `_qtyText` | `_applyMoveMaterial` `_entryFromIncoming` `addMatLine` `removeMatLine` `syncMatLineQty` |
| `updateNotifyPreview` | 13706 | 36 | `_qty` `_qtyText` | `_applyAiResultToEntryModal` `addLocRow` `applySimilarHint` `autoExtractName` `syncMatLineQty` `updateLocTotal` |
| `validateExitRows` | 12919 | 22 | `_normKey` `_qty` `nt` | `addExitRow` `removeExitRow` |
| `validateTransferRows` | 12834 | 45 | `_findLock` `_normKey` `_qty` `_syncMoveMatTotal` `nt` | `_applyMoveMaterial` `_prefillMoveModalMaterial` `addTransferRow` `addTransferRowFromChip` `removeTransferRow` |
| `wizCollect` | 8577 | 14 | `_wizPurga` | `wizFinish` `wizGo` |
| `wizFinish` | 8991 | 53 | `_btnBusy` `_btnLabel` `_he` `_wizSyncUsers` `loadDataFromGoogle` `saveSetupWizard` `showToast` `wizCollect` | `wizRender` |
| `wizGo` | 8566 | 8 | `wizCollect` `wizRender` `wizValidate` | `wizRender` |
| `wizRender` | 8609 | 113 | `_escAttr` `_he` `_wizAddEmpty` `_wizAddUserRow` `_wizDibuja` `_wizDrawUsers` `_wizGenerate` `_wizHd` `_wizLogoPick` `_wizPreset` `wizFinish` `wizGo` | `wizGo` `wizStart` |
| `wizStart` | 8558 | 7 | `wizRender` | `_handleNeedsSetup` `_offerSetupIfUnconfigured` |
| `wizValidate` | 8592 | 16 | `_wizNorm` `showToast` | `wizGo` |

