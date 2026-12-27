<?php
namespace myProjectUtils;

require_once 'classDatabase.php';
require_once 'classHelper.php';

class ProjectUtils extends \helperUtils\helperUtils {
    private $db_object_project = null;
    private $tProjects = [
        "tableName" => "projects",
        "fields" => [
            "id", "name", "number", "description", "user_id", "start_date", "end_date", "last_activity_date", "status"
        ]
    ];
    private $tGroups = [
        "tableName" => "groups",
        "fields" => [
            "id", "name", "users"
        ]
    ];
    private $tProjectsActivity = [
        "tableName" => "projects_activity",
        "fields" => [
            "id", "project_id", "group_id", "group_idx", "field_json_props", "element", "activity", "start_date", "end_date", "last_activity_date", "status"
        ]
    ];
    private $tUsers = [
        "tableName" => "users",
        "fields" => [
            "id", "user_name"
        ]
    ];
    private $tProjectsLog = [
        "tableName" => "projects_log",
        "fields" => [
            "id", "activity_date", "project_id", "activity_text"
        ]
    ];
    private $tProjectsFiles = [
        "tableName" => "projects_files",
        "fields" => [
            "id", "activity_id", "activity_target", "file_name", "orig_file_name"
        ]
    ];
    private $subGroups = [
        "SDE"       => ["sZTM","sMOR","sPre-DDP"],
        "IP Core"   => ["cZTM","cMOR","cPre-DDP"],
        "Transport" => ["tZTM","tMOR","tPre-DDP"],
    ];
    private const PATHPROJECTFILES = 'pfiles';
	// private const DIAGRAMITEMNAME = 'diagram';
    private $userID = 0;
    private $userName = '';
    private $root_access = false;
    function __construct () {
        $this->db_object_project = new \mySQLDatabaseUtils\databaseUtilsMOP();
    }
    function getRootAccess() {
        return $this->root_access;
    }
    function setRootAccess($value) {
        $this->root_access = (bool) $value;
    }
    function getProjectFilesPath(string $file_name = '') {
        return self::PATHPROJECTFILES . '/' . $file_name;
    }
    function getOwnerProjectID(int $projectID) {
        return $this->db_object_project->getOwnerProjectID($projectID);
    }
    function userCanEditProject(int $projectID) {
        return ($this->getOwnerProjectID($projectID) === $this->userID || $this->getRootAccess());
    }
    function userCanEditActivity(int $projectID, int $groupID) {
        return ($this->userInGroup($groupID) || $this->getRootAccess());
    }
    function userInGroup(int $groupID) {
        $users_list = json_decode($this->db_object_project->selectFieldFromTable($this->tGroups["tableName"], ["id" => $groupID], "users"), true);
        if ($users_list !== null && count($users_list) > 0) {
            if (in_array($this->userName, $users_list)) {
                return true;
            }
        }
        return false;
    }
    function addProject($p_name, $p_number, $p_description) {
        $currentTimestamp = time();
        $fields_obj = [
            "name" => $p_name,
            "number" => $p_number,
            "description" => $p_description,
            "user_id" => $this->userID,
            "start_date" => date('Y-m-d H:i:s', $currentTimestamp),
            "last_activity_date" => date('Y-m-d H:i:s', $currentTimestamp),
            "status" => 0,
        ];
        $new_project_id = $this->db_object_project->addObjectToTable($this->tProjects["tableName"], $fields_obj);
        return $this->getProjectsActivity($new_project_id);
    }
    function changeProject($p_id, $p_name, $p_number, $p_description) {
        $fields_obj = [
            "id" => $p_id,
            "name" => $p_name,
            "number" => $p_number,
            "description" => $p_description,
        ];
        $sql_upd = "UPDATE `" . $this->tProjects["tableName"] . "` SET `name`=:name, `number`=:number, `description`=:description WHERE `id`=:id";
        $this->db_object_project->modSQL($sql_upd , $fields_obj, false);
        return $this->getProjectsActivity($p_id);
    }
    function removeProject($projectID) {
        if ($this->userCanEditProject($projectID)) {
            if ($this->db_object_project->selectObjectFromTable($this->tProjectsActivity["tableName"], ["status" => 2, "project_id" => $projectID], $this->tProjectsActivity["fields"], [])) {
                return false;
            }
            if ($this->db_object_project->removeObjectFromTableFilter($this->tProjectsActivity["tableName"], ["project_id" => $projectID])) {
                // , "status" => 0
                $projectName = $this->getProjectName($projectID);
                if ($this->db_object_project->removeObjectFromTable($this->tProjects["tableName"], $projectID)) {
                    $this->logProject($projectID, 'Project `' . $projectName . '` was removed by user `' . $this->userName . '`');
                  return true;
                }
            }
        }
        return false;
    }
    private function logProject($projectID, $activityText) {
        $this->db_object_project->runInsertSQL($this->tProjectsLog["tableName"], [
            'activity_date' => date('Y-m-d H:i:s', time()),
            'project_id'    => $projectID,
            'activity_text' => $activityText
        ]);
    }

    function removeGroup($groupID) {
        if ($this->getRootAccess()) {
            return $this->db_object_project->removeObjectFromTable($this->tGroups["tableName"], $groupID);
        }
        return false;
    }
    // function removeGroupFromProject($activityID) {
    //     if ($this->userCanEditProject($projectID)) {
    //         if ($this->getGroupStatus($activityID) !== 0) {
    //             return false;
    //         }
    //         return $this->db_object_project->removeObjectFromTable($this->tProjectsActivity["tableName"], $activityID);
    //     }
    //     return false;
    // }

    function addGroupToProject($projectID, $groupID) {
        if ($this->userCanEditProject($projectID)) {
            $fields_obj = [
                "project_id" => $projectID,
                "field_json_props" => "",
                "status" => 0,
            ];
            $fields_obj['group_idx'] = $this->getProjectGroupIdx($projectID) + 1;
            if (is_array($groupID)) {
                foreach ($groupID as $value) {
                    $fields_obj['group_id'] = $value;
                    $this->db_object_project->addObjectToTable($this->tProjectsActivity["tableName"], $fields_obj);
                    $fields_obj['group_idx']++;
                }
            } else {
                $this->db_object_project->addObjectToTable($this->tProjectsActivity["tableName"], $fields_obj);
            }
            return $this->getProjectsActivity($projectID);
        }
        return false;
    }

    private function removeGroupFromProjectByGroup($projectID, $groupID) {
        $project_activities = $this->getProjectsActivity($projectID, $groupID);
        if ($project_activities['detail']) {
            foreach ($project_activities['detail'] as $activity_) {
                if ($activity_['status'] == '0') {
                    $this->removeActivityFromProjectByID($activity_['id']);
                }
            }
            $this->logProject($projectID, 'group `' . $this->getGroupName($groupID) . '` was removed from project `' . $this->getProjectName($projectID) . '` by user `' . $this->userName . '`');
            return $this->getProjectsActivity($projectID);
        }
        // $this->db_object_project->removeObjectFromTableFilter($this->tProjectsActivity["tableName"], ["project_id" => $projectID, "group_id" => $groupID]);
        return false;
    }
    private function removeActivityFromProjectByID($activityID) {
        $this->removeFileFromProjectActivity($activityID);
        return $this->db_object_project->removeObjectFromTableFilter($this->tProjectsActivity["tableName"], ["id" => $activityID]);
    }
    private function removeFileFromProjectActivity($activityID, $activityTarget = '') {
        if (($files_list = $this->getFilesListFromProjectActivity($activityID, $activityTarget)) && count($files_list) > 0) {
            if ($this->db_object_project->removeObjectFromTableFilter($this->tProjectsFiles["tableName"], ["activity_id" => $activityID])) {
                foreach ($files_list as $key => $file_) {
                    try {
                        unlink($this->getProjectFilesPath($file_['name']));
                    } catch  (\Throwable $e) {
                        $this->errorLog($e->getMessage());
                    }
                }
                return true;
            }
        }
        return false;
    }
    private function getFilesListFromProjectActivity($activityID, $activityTarget = '') {
        $files_list = [];
        $filters_arr = [];
        // $temp_arr = [];
        $filters_arr["activity_id"] = $activityID;
        // $filters_arr[] = ["activity_id" => $activityID];
        if ($activityTarget != '') {
            // $filters_arr[] = ["activity_target" => $activityTarget];
            $filters_arr["activity_target"] = $activityTarget;
        }
        $table_res = $this->db_object_project->selectObjectFromTable($this->tProjectsFiles["tableName"], $filters_arr);
        if ($table_res && count($table_res) > 0) {
            foreach ($table_res as $table_row) {
                $files_list[] = [
                    'target'   => $table_row['activity_target'],
                    'name'   => $table_row['file_name'],
                    'orig_name' => $table_row['orig_file_name']
                ];
            }
        }
        return $files_list;
    }
    function addFileToProjectActivity(int $projectID, int $activityID, string $fileName, string $activityTarget, string $originalFileName, int $sequence) {
        if ($this->userCanEditProject($projectID)) {
            if ($sequence == 0) {
                $this->removeFileFromProjectActivity($activityID, $activityTarget);
            }
            $uploadedFileName = bin2hex(random_bytes(5));
            $fields_obj = [
                "activity_id" => $activityID,
                "activity_target" => $activityTarget,
                "file_name" => $uploadedFileName,
                "orig_file_name" => $originalFileName
            ];
            if ($this->db_object_project->addObjectToTable($this->tProjectsFiles["tableName"], $fields_obj) != false){
                copy($fileName, $this->getProjectFilesPath($uploadedFileName));
                return true;
            }
        }
        return false;
    }
    function getUserID(string $userName) {
        $this->userID = $this->db_object_project->getUserID($userName);
        $this->userName = $userName;
        return $this->userID;
    }
    function addGroups(array $groups_list) {
        if ($this->getRootAccess()) {
            foreach ($groups_list as $group) {
                $fields_obj = [
                    "name" => $group,
                    "users" => '[]',
                ];
                if ($this->db_object_project->addObjectToTable($this->tGroups["tableName"], $fields_obj) == null) {
                    return false;
                }
            }
        }
        return $this->getGroupsList();
    }
    function getProjectsList($filters = []) {
        $selected_fields = $this->backquoteForTables([
            "t1" => $this->tProjects["fields"],
            "t2" => ["user_name"]
        ]);
        $filtered_arr = [];
        if (count($filters) < 1) {
            $filtered_arr['filter'] = 't1.`id`<>:param1';
            $filtered_arr['params'] = [
                'param1'	=> 0
            ];
		} else {
			$filtered_arr = $this->db_object_project->createFilterDB('t1', $filters, "AND");
		}
        $sql = "SELECT " . $selected_fields ." FROM " . $this->tProjects["tableName"]. " AS t1," . $this->tUsers["tableName"] . " AS t2 WHERE " . $filtered_arr['filter'] . " AND t1.`user_id`=t2.`id`";
        return $this->db_object_project->getSQL($sql, $filtered_arr['params']);
    }
    function getProjectsActivity($projectID = 0, $groupID = 0) {
        $activiry_res = [
            "info" => [],
            "detail" => []
        ];
        $project_info = [];
        $filters = [];
        $filters_activity = [];
        // if ($projectID === 0) {
        //     $project_info = $this->getProjectsList();
        // } else {
        //     $project_info = $this->getProjectsList(["id" => $projectID]);
        // }
        if ($projectID !== 0) {
            $filters["id"] = $projectID;
        }
        $project_info = $this->getProjectsList($filters);
        if ($project_info && count($project_info) > 0) {
            $filters_activity["project_id"] = $project_info[0]['id'];
            if ($groupID !== 0) {
                $filters_activity["group_id"] = $groupID;
            }
            $project_activities = $this->db_object_project->selectObjectFromTable($this->tProjectsActivity["tableName"], $filters_activity, $this->tProjectsActivity["fields"], ["group_idx"]);
            $activiry_res["info"] = $project_info[0];
            $activiry_res["detail"] = $project_activities;
        }
        return $activiry_res;
    }
    function getProjectsActivityByID($activityID) {
        $activity_res = [];
        $project_activities = $this->db_object_project->selectObjectFromTable($this->tProjectsActivity["tableName"], ["id" => $activityID], $this->tProjectsActivity["fields"], []);
        $activity_res["detail"] = $project_activities[0] ?? [];
        if (count($activity_res["detail"]) > 0) {
            $activity_res["detail"]["group_name"] = $this->getGroupName($activity_res["detail"]["group_id"]);
            $activity_res["detail"]["field_json_props"] = ($activity_res["detail"]["field_json_props"] != "") ? $activity_res["detail"]["field_json_props"] : "[]";
            $projectGroupName = $this->getProjectGroupName($activityID);
            $activity_res["detail"]["project_name"] = $projectGroupName["project_name"];
            $activity_res["detail"]["project_number"] = $projectGroupName["project_number"];
            $activity_res["detail"]["group_real_name"] = $projectGroupName["group_real_name"];
            $activity_res["detail"]["files"] = $this->getFilesListFromProjectActivity($activityID);
        }
        return $activity_res;
    }
    function getProjectsActivityAll() {
        $activiry_res = [];
        $project_info = $this->getProjectsList();
        $sql = "SELECT pa.`id`,pa.`project_id`,pa.`group_id`,pa.`group_idx`,pa.`start_date`,pa.`end_date`,pa.`last_activity_date`,pa.`status`, `groups`.`name` as group_name FROM `" . $this->tProjectsActivity["tableName"]. "` as pa, `groups` WHERE pa.`project_id`=:param1 AND pa.`group_id`=`groups`.id ORDER BY pa.`group_idx`";
        if ($project_info && count($project_info) > 0) {
            foreach ($project_info as $p_info) {
                $activity = ["info" => $p_info];
                $detail = [];
                $project_activities = $this->db_object_project->getSQL($sql, ["param1" => $p_info['id']]);
                foreach ($project_activities as $p_detail) {
                    if ($p_detail['group_name'] == 'IP Core') {
                        $p_detail['group_name'] = 'cZTM';
                    } elseif ($p_detail['group_name'] == 'Transport') {
                        $p_detail['group_name'] = 'tZTM';
                    } elseif ($p_detail['group_name'] == 'SDE') {
                        $p_detail['group_name'] = 'sZTM';
                    }
                    $detail[] = $p_detail;
                }
                $activiry_res[] = [
                    "info" =>  $p_info,
                    "detail" => $detail
                ];
            }
        }
        return $activiry_res;
    }
    function getGroupsList($filters = []) {
        $groupsList = $this->db_object_project->selectObjectFromTable($this->tGroups["tableName"], $filters, $this->tGroups["fields"]);
        if (count($filters) == 0) {
            $groupsNeedAdd = array_diff(array_merge(...array_values($this->subGroups)), array_column($groupsList, 'name'));
            if (count($groupsNeedAdd) > 0) {
                return $this->addGroups($groupsNeedAdd);
            }
        }
        return $groupsList;
    }
    function getAvailGroupsList($filters = []) {
        $allGroups = $this->db_object_project->selectObjectFromTable($this->tGroups["tableName"], $filters, $this->tGroups["fields"]);
        $availGroups = [];
        $sub_groups = [];
        $baseGroups = array_keys($this->subGroups);
        foreach ($allGroups as $projectGroup) {
            if (!in_array($projectGroup["name"], $baseGroups)) {
                foreach ($this->subGroups as $key => $values) {
                    if (in_array($projectGroup["name"], $values)) {
                        $sub_groups[$key][] = [
                            "id" => $projectGroup["id"],
                            "name" => $projectGroup["name"]
                            ];
                        break;
                    }
                }
                continue;
            }
            if (isset($projectGroup["users"]) /*&& ($usersGroup = json_decode($projectGroup["users"]))*/) {
                // $this->errorLog('projectGroup:' . print_r($projectGroup, true));
                $usersGroup = json_decode($projectGroup["users"]);
                $checkRoot = $this->getRootAccess();
                if (!$usersGroup) {
                    if ($checkRoot) {
                        $usersGroup = [SUPER_USER];
                    } else {
                        continue;
                    }
                }
                foreach ($usersGroup as $userGroup) {
                    if ($userGroup === $this->userName || $checkRoot) {
                        $availGroups[] = [
                            "id"    => $projectGroup["id"],
                            "name"  => $projectGroup["name"],
                            "alias" => $this->subGroups[$projectGroup["name"]][0],
                            "users" => $this->userName
                        ];
                        break;
                    }
                }
            }
        }
        // $this->errorLog('sub_groups:' . print_r($sub_groups, true));
        foreach ($availGroups as $key => $availGroup) {
            if (isset($sub_groups[$availGroups[$key]["name"]])) {
                $availGroups[$key]["sub_groups"] = $sub_groups[$availGroups[$key]["name"]];
            }
        }
        return $availGroups;
    }
    function getUsersList($filters = []) {
        if ($this->getRootAccess()) {
            return $this->db_object_project->selectObjectFromTable($this->tUsers["tableName"], $filters, $this->tUsers["fields"]);
        }
    }
    function addUserToGroup($userName, $groupID) {
        if ($this->getRootAccess() && $this->getUsersList(["user_name" => $userName])) {
            $usersGroup = $this->getGroupsList(["id" => $groupID])[0];
            if (isset($usersGroup) && array_key_exists('users', $usersGroup)) {
                $users_list = json_decode($usersGroup['users'] ?? '', true);
                if ($users_list) {
                    if (in_array($userName, $users_list)) {
                        return $usersGroup;
                    } else {
                        $users_list[] = $userName;
                    }
                } else {
                    $users_list = [$userName];
                }
                $sql_upd = "UPDATE `groups` SET `users`=:param1 WHERE `id`=:param2";
                $this->db_object_project->modSQL($sql_upd , [
                    'param1' => json_encode($users_list),
                    'param2' => $groupID,
                ], false);
                return $this->getGroupsList();
            }
        }
        return false;
    }
    function removeUserFromGroup($userName, $groupID) {
        if ($this->getRootAccess()) {
            $usersGroup = $this->getGroupsList(["id" => $groupID])[0];
            if (isset($usersGroup) && array_key_exists('users', $usersGroup)) {
                $users_list = json_decode($usersGroup['users'] ?? '', true);
                if ($users_list) {
                    if (in_array($userName, $users_list)) {
                        $new_users_list = array_values(array_diff($users_list, [$userName]));
                        $sql_upd = "UPDATE `groups` SET `users`=:param1 WHERE `id`=:param2";
                        $this->db_object_project->modSQL($sql_upd , [
                            'param1' => json_encode($new_users_list),
                            'param2' => $groupID,
                        ], false);
                        return $this->getGroupsList();
                    }
                }
            }
        }
        return false;
    }
    function getProjectGroupIdx($project_id, $group_id = 0) {
        $sql_params = [];
        $sql = "SELECT COALESCE(MAX(`group_idx`), 0) AS group_idx FROM projects_activity WHERE `project_id`=:param1";
        $sql_params['param1'] = $project_id;
        if ($group_id !== 0) {
            $sql = "SELECT group_idx FROM projects_activity WHERE `project_id`=:param1 AND `group_id`=:param2";
            $sql_params['param2'] = $group_id;
        }
        $group_idx = 0;
        if ($table_res = $this->db_object_project->getSQL($sql, $sql_params))
        {
            $group_idx = (int)$table_res[0]['group_idx'];
        }
        return $group_idx;
    }

    function getGroupStatus($activityID) {
        return $this->db_object_project->selectFieldFromTable($this->tProjectsActivity["tableName"], ["id" => $activityID], "status");
    }
    private function getGroupName($groupID) {
        $group_name = $this->db_object_project->selectFieldFromTable($this->tGroups["tableName"], ["id" => $groupID], "name");
        foreach ($this->subGroups as $key => $values) {
            if (array_search($group_name, $values, true) !== false) {
                $group_name = $key;
                break;
            }
        }
        return $group_name;
    }
    private function getProjectName($projectID) {
        return $this->db_object_project->selectFieldFromTable($this->tProjects["tableName"], ["id" => $projectID], "name");
    }
    function getProjectGroupName($activityID) {
        $project_names = [];
        $sql = "SELECT `projects`.`name` AS p_name, `projects`.`number` AS p_number, `groups`.`name` AS g_name FROM `projects`,`groups`,`projects_activity` WHERE `projects_activity`.`id`=:param1 AND projects_activity.`group_id`=`groups`.`id` AND `projects_activity`.`project_id`=`projects`.`id`";
        if ($table_res = $this->db_object_project->getSQL($sql, ['param1' => $activityID]));
        {
            $project_names = [
                'project_name'  => $table_res[0]['p_name'],
                'project_number'  => $table_res[0]['p_number'],
                'group_real_name'  => $table_res[0]['g_name'],
            ];
        }
        return $project_names;
    }
    function changeProjectActivity($projectID, $groupID, $group_fields, $element, $activity) {
        if (isset($group_fields['group_idx']) && $this->userCanEditProject($projectID)) {
            if ($group_fields['group_idx'] == 0) {
                $this->removeGroupFromProjectByGroup($projectID, $groupID);
                return $this->getProjectsActivity($projectID);
            }
            $current_group_idx = $this->getProjectGroupIdx($projectID, $groupID);
            $group_id_arr = [];
            $nop = false;
            $plus = true;
            $sql = "SELECT `id`, `group_idx` FROM `projects_activity` WHERE `project_id`=:param1 AND ";
            if ($group_fields['group_idx'] < $current_group_idx) {
                $sql .= " `group_idx`>=:param3 AND `group_idx`<:param2";
            } elseif ($group_fields['group_idx'] > $current_group_idx) {
                $sql .= " `group_idx`>:param2 AND `group_idx`<=:param3";
                $plus = false;
            } else {
                $nop = true;
            }
            $sql .= " ORDER BY `id`";
            if (!$nop && ($table_res = $this->db_object_project->getSQL($sql, ["param1" => $projectID, "param2" => $current_group_idx, "param3" => $group_fields['group_idx']]))) {
                $sql_upd = "UPDATE `projects_activity` SET `group_idx`=:param1 WHERE `id`=:param2";
                foreach ($table_res as $result) {
                    $new_idx = ($plus) ? $result['group_idx'] + 1 : $result['group_idx'] - 1;
                    $this->db_object_project->modSQL($sql_upd , [
                        'param1' => $new_idx,
                        'param2' => $result['id']
                    ], false);
                }
                $sql_upd = "UPDATE `projects_activity` SET `group_idx`=:param1 WHERE `project_id`=:param2 AND `group_id`=:param3";
                $this->db_object_project->modSQL($sql_upd , [
                    'param1' => $group_fields['group_idx'],
                    'param2' => $projectID,
                    'param3' => $groupID,
                ], false);
            }
            return $this->getProjectsActivity($projectID);
        } elseif ($this->userCanEditActivity($projectID, $groupID) && isset($group_fields['field_json_props'])) {
            $sql = "/*CHANGE_ACTIVITY*/ SELECT `id`,`start_date`,`status` FROM `" .$this->tProjectsActivity["tableName"]. "` WHERE `project_id`=:param1 AND `group_id`=:param2";
            $currentTimestamp = time();
            $start_date = date('Y-m-d H:i:s', $currentTimestamp);
            $last_activity_date = date('Y-m-d H:i:s', $currentTimestamp);
            $end_date = date('Y-m-d H:i:s', $currentTimestamp);
            $count_field_props = count($group_fields['field_json_props']);
            $status = 2;
            if (isset($group_fields['target_date'])) {
                // $start_date = $group_fields['target_date'];
                $last_activity_date = $group_fields['target_date'];
                $status = 1;
            }
            if ($table_res = $this->db_object_project->getSQL($sql, ["param1" => $projectID, "param2" => $groupID])) {
                $activityID = $table_res[0]['id'];
                if ($table_res[0]['status'] == 1) {
                    $start_date = $table_res[0]['start_date'];
                }
                if (($table_res[0]['status'] == 0 || $table_res[0]['status'] == 1) && $count_field_props !== 0) {
                    $sql_params = [
                        'param1' => json_encode($group_fields['field_json_props']),
                        'param2' => $start_date,
                        'param3' => $last_activity_date,
                        'param4' => $activityID,
                        'param5' => $element,
                        'param6' => $activity,
                        'param7' => $status
                    ];
                    $sql_upd = "UPDATE `" .$this->tProjectsActivity["tableName"]. "` SET `field_json_props`=:param1,`element`=:param5,`activity`=:param6,`start_date`=:param2,`last_activity_date`=:param3,`status`=:param7 WHERE `id`=:param4";
                    $this->db_object_project->modSQL($sql_upd , $sql_params, false);
                } elseif ($count_field_props == 0) {
                    // ($table_res[0]['status'] == 0 || $table_res[0]['status'] == 1) &&
                    $start_date = $table_res[0]['start_date'];
                    $start_date = null;
                    $last_activity_date = null;
                    $end_date = null;
                    $status = 0;
                    $sql_params = [
                        'param1' => '',
                        'param2' => $start_date,
                        'param3' => $last_activity_date,
                        'param4' => $status,
                        'param5' => $activityID,
                        'param6' => '',
                        'param7' => ''
                    ];
                    $sql_upd = "UPDATE `" .$this->tProjectsActivity["tableName"]. "` SET `field_json_props`=:param1,`start_date`=:param2,`element`=:param7,`activity`=:param6,`last_activity_date`=:param3,`status`=:param4 WHERE `id`=:param5";
                    $this->db_object_project->modSQL($sql_upd , $sql_params, false);
                    $this->removeFileFromProjectActivity($activityID);                 
                    $this->logProject($projectID, 'Group `' . $this->getGroupName($groupID) . '` was cleared in project `' . $this->getProjectName($projectID) . '` by user `' . $this->userName . '`');
                }
                return $this->getProjectsActivityByID($activityID);
            }
        }
        return false;
    }
    // private function changeProjectActivityByID($activityID, $field_json_props) {
    //     $sql_upd = "/*CHANGE_ACTIVITY By ID*/UPDATE `" . $this->tProjectsActivity["tableName"] . "` SET `field_json_props`=:param1 WHERE `id`=:param5";
    //     $sql_params = [
    //         'param1' => $field_json_props,
    //         'param5' => $activityID,
    //     ];
    //     $this->db_object_project->modSQL($sql_upd , $sql_params, false);
    //     return $this->getProjectsActivityByID($activityID);
    // }
    // function uploadFileForProject($activityID, $file_upload) {
    //     $projectActivity = $this->getProjectsActivityByID($activityID);
    //     $field_props = json_decode($projectActivity['detail']['field_json_props'], true);
    //     $path_to_pfiles = self::PATHPROJECTFILES . '/';
    //     if ($field_props) {
    //         $exist_file = '';
    //         foreach ($this->yieldInnerValuesWithKeys($field_props) as $fieldName => $value) {
    //             file_put_contents('temp/array.txt', $projectActivity['detail']['field_json_props']);
    //             if ($fieldName === self::DIAGRAMITEMNAME) {
    //                 $exist_file = $value['default'];
    //                 break;
    //             }
    //         }
    //         if ($exist_file !== '') {
    //             unlink($path_to_pfiles . $exist_file);
    //         }
    //         $uploadedFileName = bin2hex(random_bytes(5));
    //         copy($file_upload, $path_to_pfiles . $uploadedFileName);
    //         array_push($field_props, [
    //             'fields'    => [[
    //                 'fieidID' => 'diagram',
    //                 'fieldName' => 'diagram',
    //                 'default' => $uploadedFileName,
    //             ]]
    //         ]);
    //         $field_json_props = json_encode($field_props);
    //         return $this->changeProjectActivityByID($activityID, $field_json_props);
    //     }
    // }
}


