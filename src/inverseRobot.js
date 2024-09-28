'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const resultRobot = {};
  const arrOfRobotKeys = Object.values(robot);
  const valuesForRobot = Object.keys(robot);

  for (let i = 0; i < arrOfRobotKeys.length; i++) {
    resultRobot[arrOfRobotKeys[i]] = valuesForRobot[i];
  }

  if (Object.keys(robot).length === Object.keys(resultRobot).length) {
    return resultRobot;
  } else {
    return null;
  }
}

module.exports = inverseRobot;
